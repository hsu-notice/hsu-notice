import json
from datetime import datetime
import re

def is_match(notice, user) -> bool:
    """공지(자격요건)가 사용자에게 해당하는지 판단.
    notice: DB Notice 객체 / user: DB User 객체
    """
    # 분석 안 된 공지는 매칭 불가 → 일단 보여주는 쪽(True)으로
    if not notice.analyzed:
        return True

    grades = json.loads(notice.grades or "[]")
    departments = json.loads(notice.departments or "[]")
    tags = json.loads(notice.tags or "[]")
    user_tags = json.loads(user.interest_tags or "[]")

    # 1. 학년 조건: 공지에 학년 제한이 있으면 사용자 학년이 포함돼야 함
    if grades and user.grade not in grades:
        return False

    # 2. 학과 조건: 제한이 있으면 사용자 학과가 포함돼야 함
    #    (부분 일치 허용: "컴퓨터공학부"가 "컴퓨터" 포함 등)
    if departments:
        matched = any(
            d in user.department or user.department in d
            for d in departments
        )
        if not matched:
            return False

    # 3. 재학 상태: 공지가 '재학생' 한정인데 사용자가 휴학이면 제외
    if notice.enrollment == "재학생" and user.enrollment != "재학":
        return False

    # 4. 관심 태그: 공지 태그 중 하나라도 사용자 관심사와 겹쳐야 함
    #    (단, 공지에 태그가 없거나 '전체'면 모두 통과)
    if tags and "전체" not in tags:
        if not any(t in user_tags for t in tags):
            return False

    return True


def match_notices_for_user(notices, user):
    """사용자에게 해당하는 공지만 필터링해서 반환"""
    return [n for n in notices if is_match(n, user)]

# ── 적합도 스코어링 ──────────────────────────────

def _parse_deadline(deadline_str: str):
    """자유형식 마감일 문자열에서 날짜를 추출. 실패 시 None."""
    if not deadline_str:
        return None
    # "2026-09-04", "2026. 9. 18.(금)", "9월 5일" 등 다양한 형식 대응
    # 1) YYYY-MM-DD
    m = re.search(r"(\d{4})[-.\s]+(\d{1,2})[-.\s]+(\d{1,2})", deadline_str)
    if m:
        try:
            return datetime(int(m.group(1)), int(m.group(2)), int(m.group(3)))
        except ValueError:
            return None
    # 2) "9월 5일" → 올해로 가정
    m = re.search(r"(\d{1,2})\s*월\s*(\d{1,2})\s*일", deadline_str)
    if m:
        try:
            return datetime(datetime.now().year, int(m.group(1)), int(m.group(2)))
        except ValueError:
            return None
    return None


def calculate_score(notice, user) -> dict:
    """공지-사용자 적합도를 0~100으로 계산. 점수 + 요소별 분해 반환."""
    breakdown = {}

    grades = json.loads(notice.grades or "[]")
    departments = json.loads(notice.departments or "[]")
    tags = json.loads(notice.tags or "[]")
    user_tags = json.loads(user.interest_tags or "[]")
    user_keywords = json.loads(getattr(user, "keywords", None) or "[]")  # 없으면 빈 배열

    # 1. 학과 (25)
    if not departments:
        dept_score = 17  # 제한 없음 = 누구나 (중간값)
    else:
        exact = any(user.department == d for d in departments)
        partial = any(d in user.department or user.department in d for d in departments)
        dept_score = 25 if exact else (13 if partial else 0)
    breakdown["학과"] = dept_score

    # 2. 학년 (15)
    if not grades:
        grade_score = 11
    else:
        grade_score = 15 if user.grade in grades else 0
    breakdown["학년"] = grade_score

    # 3. 관심 태그 (20) — 겹치는 개수 비례
    if not tags:
        tag_score = 5
    else:
        overlap = len([t for t in tags if t in user_tags])
        tag_score = 0 if overlap == 0 else (14 if overlap == 1 else 20)
    breakdown["태그"] = tag_score

    # 4. 관심 키워드 (20) — 지금은 자리만, 키워드 없으면 0
    #    (보고서에선 높은 가중치 축으로 설명, 실제 동작은 추후 구현)
    kw_score = 0
    if user_keywords:
        text = f"{notice.title} {notice.summary}"
        hit = len([k for k in user_keywords if k in text])
        kw_score = min(20, hit * 10)
    breakdown["키워드"] = kw_score

    # 5. 재학 상태 (5)
    if notice.enrollment == "재학생":
        enroll_score = 5 if user.enrollment == "재학" else 0
    else:
        enroll_score = 5
    breakdown["재학"] = enroll_score

    # 6. 마감 임박도 (15) — 파싱 실패 시 기본점수 8
    dl = _parse_deadline(notice.deadline)
    if dl is None:
        deadline_score = 8  # 파싱 실패 → 중립 기본점수
    else:
        days_left = (dl - datetime.now()).days
        if days_left < 0:
            deadline_score = 0        # 이미 지남
        elif days_left <= 3:
            deadline_score = 15       # 임박
        elif days_left <= 7:
            deadline_score = 11
        else:
            deadline_score = 6
    breakdown["마감"] = deadline_score

    total = sum(breakdown.values())

    # 등급 라벨
    if total >= 80:
        grade_label = "강력 추천"
    elif total >= 60:
        grade_label = "추천"
    elif total >= 40:
        grade_label = "관련 있음"
    else:
        grade_label = "낮음"

    return {"score": total, "grade": grade_label, "breakdown": breakdown}


def build_reason(breakdown: dict) -> str:
    """점수 분해를 추천 이유 문장으로 변환 (점수 있는 항목만)."""
    parts = []
    if breakdown.get("학과", 0) >= 13:
        parts.append("학과 관련")
    if breakdown.get("학년", 0) >= 15:
        parts.append("학년 해당")
    if breakdown.get("태그", 0) >= 14:
        parts.append("관심사 부합")
    if breakdown.get("키워드", 0) > 0:
        parts.append("키워드 일치")
    if breakdown.get("마감", 0) >= 11:
        parts.append("마감 임박")
    if not parts:
        return "전체 대상 공지"
    return " · ".join(parts)

def match_reason(notice, user) -> str:
    """이 공지가 사용자에게 매칭된 이유를 한 줄로 생성."""
    reasons = []

    grades = json.loads(notice.grades or "[]")
    departments = json.loads(notice.departments or "[]")
    tags = json.loads(notice.tags or "[]")
    user_tags = json.loads(user.interest_tags or "[]")

    if grades and user.grade in grades:
        reasons.append(f"{user.grade}학년 대상")

    if departments:
        for d in departments:
            if d in user.department or user.department in d:
                reasons.append(f"{d} 관련")
                break

    if tags:
        matched_tags = [t for t in tags if t in user_tags]
        if matched_tags:
            reasons.append(f"관심 태그: {', '.join(matched_tags)}")

    if not reasons:
        return "전체 학생 대상 공지"

    return " · ".join(reasons)