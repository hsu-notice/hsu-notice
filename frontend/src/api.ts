// 백엔드 API 호출 모듈
// 안드로이드 에뮬레이터에서 PC의 localhost는 10.0.2.2 로 접근
const BASE_URL = 'http://10.0.2.2:8000';

export type Notice = {
  id: string;
  title: string;
  category: string;
  writer: string;
  date: string;
  url: string;
};

export type NoticeDetail = {
  id: string;
  title: string;
  body: string;
  attachments: { name: string; url: string }[];
  url: string;
  pinned: boolean;
};

export async function fetchNotices(page: number = 1): Promise<Notice[]> {
  const res = await fetch(`${BASE_URL}/notices?page=${page}`);
  if (!res.ok) throw new Error('목록 조회 실패');
  return res.json();
}

export async function fetchNoticeDetail(id: string): Promise<NoticeDetail> {
  const res = await fetch(`${BASE_URL}/notices/${id}`);
  if (!res.ok) throw new Error('상세 조회 실패');
  return res.json();
}