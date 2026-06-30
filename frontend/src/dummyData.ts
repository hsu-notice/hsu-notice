// 백엔드 연동 전 임시 더미 데이터
// 실제로는 서버에서 받아올 값들. 팀원이 구조만 참고하고 교체하면 됨

export type Notice = {
  id: string;
  title: string;
  date: string;
  forMe: boolean; // 나에게 해당하는 공지인지
};

export type AnalyzedNotice = {
  id: string;
  title: string;
  summary: string;   // AI가 만든 요약문
  reason: string;    // 나에게 해당하는 이유
};

export const DUMMY_NOTICES: Notice[] = [
  { id: '1', title: 'SW중심대학사업단 하계 현장실습 모집', date: '2026.05.18', forMe: true },
  { id: '2', title: '2026 여름계절학기 설강/폐강 강좌 공지', date: '2026.05.18', forMe: true },
  { id: '3', title: '교내 정전 복구 완료 및 후속 조치 안내', date: '2026.05.18', forMe: false },
  { id: '4', title: '토스쇼핑 주니어MD 채용 안내', date: '2026.05.18', forMe: false },
  { id: '5', title: 'GLOBAL TALENT FAIR 채용박람회', date: '2026.05.18', forMe: true },
];

export const DUMMY_ANALYZED: AnalyzedNotice[] = [
  {
    id: '1',
    title: 'SW중심대학사업단 하계 현장실습 모집',
    summary: '3~4학년 SW학과 재학생 대상 하계 현장실습 모집. 신청 마감 5/26.',
    reason: '컴퓨터공학부 3학년 → 자격 충족',
  },
  {
    id: '5',
    title: 'GLOBAL TALENT FAIR 채용박람회',
    summary: '6/1~6/2 COEX, 외투기업·해외취업 채용박람회.',
    reason: '관심 태그: 취업',
  },
];

export const DUMMY_KEYWORDS: string[] = ['현장실습', '장학금', '취업'];
