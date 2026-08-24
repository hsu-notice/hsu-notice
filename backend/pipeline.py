import json
import time
from database import SessionLocal, Notice, init_db
from crawler import fetch_notice_list, fetch_notice_detail
from analyze import analyze_notice   # analyzer 파일명이 analyze.py 라고 했으니 맞춤


def run_pipeline(pages: int = 1):
    """목록 크롤링 → 새 공지 분석 → DB 저장"""
    init_db()
    db = SessionLocal()

    new_count = 0
    for page in range(1, pages + 1):
        notices = fetch_notice_list(page)
        for n in notices:
            # 이미 DB에 있고 '분석까지 완료'된 경우만 스킵
            existing = db.query(Notice).filter(Notice.id == n["id"]).first()
            if existing and existing.analyzed:
                continue
            # 분석 실패로 남은 건 지우고 다시
            if existing and not existing.analyzed:
                db.delete(existing)
                db.commit()


            # 상세 본문 가져오기
            detail = fetch_notice_detail(n["id"])

            # Gemini 분석
            try:
                result = analyze_notice(detail["title"], detail["body"])
                analyzed = True
            except Exception as e:
                print(f"  분석 실패 ({n['id']}): {e}")
                result = {}
                analyzed = False

            # DB에 저장
            notice = Notice(
                id=n["id"],
                title=n["title"],
                category=n["category"],
                writer=n["writer"],
                date=n["date"],
                url=n["url"],
                pinned=n["pinned"],
                body=detail["body"],
                analyzed=analyzed,
                summary=result.get("summary", ""),
                grades=json.dumps(result.get("grades", []), ensure_ascii=False),
                departments=json.dumps(result.get("departments", []), ensure_ascii=False),
                enrollment=result.get("enrollment", ""),
                tags=json.dumps(result.get("tags", []), ensure_ascii=False),
                deadline=result.get("deadline", ""),
            )
            db.add(notice)
            db.commit()
            new_count += 1
            print(f"  저장: [{n['category']}] {n['title'][:30]}")

            # 무료 티어 분당 10회 제한 대응 (여유롭게 7초)
            time.sleep(5)

    db.close()
    print(f"\n완료. 새로 저장된 공지: {new_count}개")


if __name__ == "__main__":
    run_pipeline(pages=1)