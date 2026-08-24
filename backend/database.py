from sqlalchemy import create_engine, Column, String, Boolean, Text, DateTime
from sqlalchemy.orm import declarative_base, sessionmaker
from datetime import datetime

# SQLite 파일 하나 사용. 나중에 PostgreSQL 전환 시 이 URL만 교체
DATABASE_URL = "sqlite:///./notices.db"

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(bind=engine)
Base = declarative_base()


class Notice(Base):
    __tablename__ = "notices"

    id = Column(String, primary_key=True)         # 게시글 ID (223374 등)
    title = Column(String)
    category = Column(String)
    writer = Column(String)
    date = Column(String)
    url = Column(String)
    pinned = Column(Boolean, default=False)
    body = Column(Text)

    # Gemini 분석 결과 (JSON 문자열로 저장)
    analyzed = Column(Boolean, default=False)     # 분석 완료 여부
    summary = Column(Text)
    grades = Column(Text)        # JSON: ["3","4"]
    departments = Column(Text)   # JSON: ["컴퓨터공학부"]
    enrollment = Column(String)  # "재학생" 등
    tags = Column(Text)          # JSON: ["학사"]
    deadline = Column(String)

    created_at = Column(DateTime, default=datetime.now)


class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True)  # 기기 ID 또는 임의 ID
    grade = Column(String)                  # "3"
    department = Column(String)             # "컴퓨터공학부" (또는 트랙명)
    student_id = Column(String)             # "21700000"
    enrollment = Column(String)             # "재학" / "휴학"
    interest_tags = Column(Text)            # JSON: ["장학금","취업"]
    fcm_token = Column(String)              # 푸시용 (나중에)
    created_at = Column(DateTime, default=datetime.now)

def init_db():
    """테이블 생성 (없으면 만들고, 있으면 그대로)"""
    Base.metadata.create_all(engine)


if __name__ == "__main__":
    init_db()
    print("DB 초기화 완료 → notices.db 생성됨")