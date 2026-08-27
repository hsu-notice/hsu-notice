import json
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from crawler import fetch_notice_list, fetch_notice_detail
from database import SessionLocal, Notice, User
from matcher import match_notices_for_user, match_reason,calculate_score, build_reason
from pydantic import BaseModel
from typing import List

app = FastAPI()

# 프론트(RN 앱)에서 호출할 수 있게 CORS 허용
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],      # 임시허용
    allow_methods=["*"],
    allow_headers=["*"],
)

def notice_to_dict(n: Notice):
    return {
        "id": n.id,
        "title": n.title,
        "category": n.category,
        "writer": n.writer,
        "date": n.date,
        "url": n.url,
        "pinned": n.pinned,
        "summary": n.summary,
        "grades": json.loads(n.grades or "[]"),
        "departments": json.loads(n.departments or "[]"),
        "enrollment": n.enrollment,
        "tags": json.loads(n.tags or "[]"),
        "deadline": n.deadline,
    }

# 사용자 프로필 등록/수정용 입력 모델
class UserProfile(BaseModel):
    id: str
    grade: str
    department: str
    student_id: str = ""
    enrollment: str = "재학"
    interest_tags: List[str] = []


@app.post("/users")
def upsert_user(profile: UserProfile):
    """사용자 프로필 저장 (있으면 수정, 없으면 생성)"""
    db = SessionLocal()
    user = db.query(User).filter(User.id == profile.id).first()
    if not user:
        user = User(id=profile.id)
        db.add(user)
    user.grade = profile.grade
    user.department = profile.department
    user.student_id = profile.student_id
    user.enrollment = profile.enrollment
    user.interest_tags = json.dumps(profile.interest_tags, ensure_ascii=False)
    db.commit()
    db.close()
    return {"status": "saved"}


@app.get("/notices/for-me/{user_id}")
def get_my_notices(user_id: str):
    """사용자 맞춤 공지 — 적합도 점수 계산, 40점 미만 제외, 점수순 정렬"""
    db = SessionLocal()
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        db.close()
        return {"error": "user not found"}

    all_notices = db.query(Notice).all()
    scored = []
    for n in all_notices:
        result = calculate_score(n, user)
        if result["score"] < 40:      # 40점 미만 숨김
            continue
        d = notice_to_dict(n)
        d["score"] = result["score"]
        d["grade"] = result["grade"]
        d["reason"] = build_reason(result["breakdown"])
        scored.append(d)

    # 점수 높은 순 정렬
    scored.sort(key=lambda x: x["score"], reverse=True)
    db.close()
    return scored

@app.get("/notices")
def get_notices():
    """전체 공지 목록 (DB에서, 분석결과 포함)"""
    db = SessionLocal()
    items = db.query(Notice).order_by(Notice.pinned.desc(), Notice.date.desc()).all()
    db.close()
    return [notice_to_dict(n) for n in items]


@app.get("/notices/{notice_id}")
def get_notice_detail(notice_id: str):
    """공지 상세 (DB에서, 본문 포함)"""
    db = SessionLocal()
    n = db.query(Notice).filter(Notice.id == notice_id).first()
    db.close()
    if not n:
        return {"error": "not found"}
    d = notice_to_dict(n)
    d["body"] = n.body
    return d


@app.get("/health")
def health():
    return {"status": "ok"}