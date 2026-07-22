from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from crawler import fetch_notice_list, fetch_notice_detail

app = FastAPI()

# 프론트(RN 앱)에서 호출할 수 있게 CORS 허용
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],      # 임시허용
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/notices")
def get_notices(page: int = 1):
    """공지 목록"""
    return fetch_notice_list(page)


@app.get("/notices/{notice_id}")
def get_notice_detail(notice_id: str):
    """공지 상세"""
    return fetch_notice_detail(notice_id)


@app.get("/health")
def health():
    return {"status": "ok"}