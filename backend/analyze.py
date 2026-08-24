import os
from dotenv import load_dotenv
from google import genai
from google.genai import types

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

# 자격요건 추출 결과의 고정 스키마
SCHEMA = {
    "type": "object",
    "properties": {
        "summary": {"type": "string", "description": "공지 한 줄 요약"},
        "grades": {
            "type": "array",
            "items": {"type": "string"},
            "description": "해당 학년 (예: ['3','4']). 전체 대상이면 빈 배열",
        },
        "departments": {
            "type": "array",
            "items": {"type": "string"},
            "description": "해당 학과/계열. 제한 없으면 빈 배열",
        },
        "enrollment": {
            "type": "string",
            "enum": ["재학생", "전체", "졸업예정자", "휴학생"],
            "description": "대상 학적 상태",
        },
        "tags": {
            "type": "array",
            "items": {"type": "string"},
            "description": "관심 태그 (장학금/취업/현장실습/해외/창업/학사/비교과/시설 중)",
        },
        "deadline": {
            "type": "string",
            "description": "신청 마감일 (YYYY-MM-DD 또는 원문 표기). 없으면 빈 문자열",
        },
    },
    "required": ["summary", "grades", "departments", "enrollment", "tags", "deadline"],
}

SYSTEM_PROMPT = """너는 대학 공지사항에서 자격요건을 추출하는 분석기다.
주어진 공지 제목과 본문을 읽고, 지정된 JSON 스키마에 맞춰 자격요건을 추출하라.
- 특정 학년/학과 제한이 없으면 해당 배열을 비워라.
- 제목에 마감일((~8/17) 등)이 있으면 deadline에 반영하라.
- tags는 반드시 주어진 후보 중에서만 골라라.
- 확실하지 않으면 넓게(전체 대상으로) 판단하라."""


def analyze_notice(title: str, body: str) -> dict:
    """공지 제목+본문을 넣으면 자격요건 JSON을 반환한다."""
    content = f"[제목]\n{title}\n\n[본문]\n{body[:3000]}"  # 본문 과도하게 길면 자름

    response = client.models.generate_content(
        model="gemini-3.5-flash-lite",
        contents=content,
        config=types.GenerateContentConfig(
            system_instruction=SYSTEM_PROMPT,
            response_mime_type="application/json",
            response_schema=SCHEMA,
            temperature=0.2,  # 추출 작업이라 낮게
        ),
    )

    import json
    return json.loads(response.text)


# 테스트
if __name__ == "__main__":
    from crawler import fetch_notice_detail
    import json

    # 트랙변경 공지 — 자격요건 텍스트가 본문에 있는 케이스
    detail = fetch_notice_detail("223374")
    result = analyze_notice(detail["title"], detail["body"])
    print(json.dumps(result, ensure_ascii=False, indent=2))