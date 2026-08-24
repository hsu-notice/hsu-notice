import json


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