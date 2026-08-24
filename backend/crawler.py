from datetime import datetime, timedelta
import re
import requests
from bs4 import BeautifulSoup

BASE = "https://hansung.ac.kr"
LIST_URL = f"{BASE}/bbs/hansung/2127/artclList.do"

# 학교 서버가 봇 차단 안 하도록 브라우저처럼 위장
HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
                  "AppleWebKit/537.36 (KHTML, like Gecko) "
                  "Chrome/120.0 Safari/537.36"
}


def fetch_notice_list(page: int = 1):
    """공지 목록 페이지에서 글 목록을 뽑아온다. (페이징은 POST 방식)"""
    # pageForm이 POST로 보내는 파라미터들을 그대로 재현
    payload = {
        "page": str(page),
        "findType": "",
        "findWord": "",
        "findClSeq": "",
        "findOpnwrd": "",
        "rgsBgndeStr": "",
        "rgsEnddeStr": "",
        "layout": "",
    }
    res = requests.post(LIST_URL, data=payload, headers=HEADERS, timeout=10)
    res.raise_for_status()
    soup = BeautifulSoup(res.text, "html.parser")

    notices = []
    seen = set()  # 중복 제거용 (상단 고정공지가 목록에 또 나옴)

    # artclView 링크를 직접 찾아서 그 부모 행(tr)을 기준으로 파싱
    for link_tag in soup.select("a[href*='artclView.do']"):
            row = link_tag.find_parent("tr")
            if not row:
                continue

            cols = row.find_all("td")
            if len(cols) < 5:
                continue  # 정상 행이 아니면 스킵

            # td[0] 번호 — 고정공지는 '일반공지'(글자), 일반글은 숫자
            num_text = cols[0].get_text(strip=True)
            is_pinned = not num_text.isdigit()

            # 2페이지 이상에서는 고정공지 건너뛰기 (A 방식)
            if page >= 2 and is_pinned:
                continue

            href = link_tag.get("href", "")
            parts = href.strip("/").split("/")
            notice_id = parts[3] if len(parts) > 3 else None
            if not notice_id or notice_id in seen:
                continue
            seen.add(notice_id)

            # td[1] = 카테고리 + 제목
            # 카테고리는 em 태그(이탤릭), 제목은 그 뒤 텍스트
            cat_tag = cols[1].select_one(".cate-name")
            category = cat_tag.get_text(strip=True) if cat_tag else ""

            # 제목: 링크 텍스트에서 카테고리와 '새글' 제거
            title = link_tag.get_text(strip=True)
            if category and title.startswith(category):
                title = title[len(category):].strip()
            title = title.replace("새글", "").strip()

            # td[2] = 작성자, td[4] = 작성일 (위치 고정)
            writer = cols[2].get_text(strip=True)
            date = cols[4].get_text(strip=True)

            notices.append({
                "id": notice_id,
                "title": title,
                "category": category,
                "writer": writer,
                "date": date,
                "url": f"{BASE}{href}",
                "pinned": is_pinned,
            })

    # 최근 3개월 공지만 (상단 고정공지의 과거 글 제외)
    cutoff = datetime.now() - timedelta(days=90)
    recent = []
    for n in notices:
        if not n["date"]:
            continue
        try:
            d = datetime.strptime(n["date"], "%Y.%m.%d")
        except ValueError:
            continue
        if d >= cutoff:
            recent.append(n)
    return recent

def fetch_notice_detail(notice_id: str):
    """개별 공지 상세 페이지에서 제목·본문 텍스트를 뽑아온다."""
    url = f"{BASE}/bbs/hansung/2127/{notice_id}/artclView.do"
    res = requests.get(url, headers=HEADERS, timeout=10)
    res.raise_for_status()
    soup = BeautifulSoup(res.text, "html.parser")

    # 제목: 상세 페이지 제목 영역
    title_tag = soup.select_one(".board-view strong, .view-title, .artclViewTitle")
    title = title_tag.get_text(strip=True) if title_tag else ""

    # 본문 영역
    body_tag = soup.select_one(".viewCont")
    if body_tag:
        # <br>과 <p>는 줄바꿈으로 살리고, 나머지 잘게 쪼개진 태그는 이어붙임
        for br in body_tag.find_all("br"):
            br.replace_with("\n")
        # 문단(p, div) 뒤에 줄바꿈 표시 삽입
        for p in body_tag.find_all(["p", "div"]):
            p.append("\n")
        # separator 없이 추출 → 글자 단위 줄바꿈 방지
        body_text = body_tag.get_text()
    else:
        body_text = ""

    body_text = _clean_body(body_text)

    # 첨부파일 링크 수집 (.hwp, .pdf 등)
    attachments = []
    for a in soup.select("a[href*='download.do']"):
        fname = a.get_text(strip=True)
        if fname:
            attachments.append({
                "name": fname,
                "url": f"{BASE}{a.get('href')}",
            })

    return {
        "id": notice_id,
        "title": title,
        "body": body_text,       # 이미지뿐인 글은 빈 문자열일 수 있음
        "attachments": attachments,
        "url": url,
    }


def _clean_body(text: str) -> str:
    """본문 앞 메타데이터 제거 + 과도한 줄바꿈/공백 정리."""
    import re
    # 3줄 이상 연속 줄바꿈 → 2줄로
    text = re.sub(r"\n{3,}", "\n\n", text)

    lines = [ln.strip() for ln in text.split("\n")]
    cleaned = []
    skip_next = False
    for ln in lines:
        if ln in ("작성일 :", "작성자 :", "조회수 :"):
            skip_next = True
            continue
        if skip_next:
            skip_next = False
            continue
        cleaned.append(ln)

    # 빈 줄 처리: 연속 빈 줄은 하나로
    result = []
    for ln in cleaned:
        if ln == "" and (not result or result[-1] == ""):
            continue
        result.append(ln)

    return "\n".join(result).strip()


# 단독 실행 시 테스트
if __name__ == "__main__":
    p1 = fetch_notice_list(1)
    for n in p1[:8]:
        pin = "📌" if n["pinned"] else "  "
        print(f"{pin} [{n['category']}] {n['title'][:30]} | {n['writer']} | {n['date']}")
