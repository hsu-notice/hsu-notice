// 네비게이션 스택의 화면 목록과 각 화면이 받는 파라미터 정의
// 화면을 추가하면 여기에도 등록해야 타입 체크가 됨

export type RootStackParamList = {
  Onboarding: undefined;        // 온보딩: 프로필 입력
  Feed: undefined;              // 공지 피드 목록
  NotificationSettings: undefined; // 알림 설정
  NoticeDetail: { noticeId: string }; // 공지 상세 (공지 ID 전달)
};
