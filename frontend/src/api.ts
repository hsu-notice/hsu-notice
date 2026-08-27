// 백엔드 API 호출 모듈
// 안드로이드 에뮬레이터에서 PC의 localhost는 10.0.2.2
const BASE_URL = 'http://10.0.2.2:8000';

// 임시 사용자 ID (나중에 기기 고유 ID로 교체)
export const USER_ID = 'test1';

export type Notice = {
  id: string;
  title: string;
  category: string;
  writer: string;
  date: string;
  url: string;
  pinned: boolean;
  summary: string;
  grades: string[];
  departments: string[];
  enrollment: string;
  tags: string[];
  deadline: string;
  reason?: string;
  score?: number;
  grade?: string;
};

export type NoticeDetail = Notice & { body: string };

export type UserProfile = {
  id: string;
  grade: string;
  department: string;
  student_id: string;
  enrollment: string;
  interest_tags: string[];
};

// 전체 공지
export async function fetchNotices(): Promise<Notice[]> {
  const res = await fetch(`${BASE_URL}/notices`);
  if (!res.ok) throw new Error('목록 조회 실패');
  return res.json();
}

// 나에게 맞는 공지
export async function fetchMyNotices(userId: string = USER_ID): Promise<Notice[]> {
  const res = await fetch(`${BASE_URL}/notices/for-me/${userId}`);
  if (!res.ok) throw new Error('맞춤 공지 조회 실패');
  const data = await res.json();
  // 사용자 없을 때 {error:...} 반환하므로 방어
  return Array.isArray(data) ? data : [];
}

// 공지 상세
export async function fetchNoticeDetail(id: string): Promise<NoticeDetail> {
  const res = await fetch(`${BASE_URL}/notices/${id}`);
  if (!res.ok) throw new Error('상세 조회 실패');
  return res.json();
}

// 프로필 저장
export async function saveUserProfile(profile: UserProfile): Promise<void> {
  const res = await fetch(`${BASE_URL}/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(profile),
  });
  if (!res.ok) throw new Error('프로필 저장 실패');
}