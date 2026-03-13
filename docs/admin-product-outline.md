# Doctorgarden Admin Product Outline

## Goal

`doctorgarden-admin` 는 메인 서비스인 `Doctorgarden` 와 분리된 운영 전용 관리자 시스템이다.

현재 메인 앱은 농장 운영자용 콘솔 성격이 강하고, 다음 영역을 직접 다루고 있다.

- 대시보드
- 구역 운영
- 구역 설정
- 환경 / 양액
- 알람
- 작업 / 유지보수
- 장치 관리
- 작물 관리
- 센서 관리
- 레시피 관리
- 자동화
- 리포트
- 사용자 / 권한
- 설정
- SaaS 관리
- 지원 / 로그

분리 관리자 레포의 역할은 "현장 운영 UI" 를 그대로 복제하는 것이 아니라, 운영 책임자 / 본사 관리자 / SaaS 운영자가 더 높은 관점에서 상태를 통제하고 의사결정하는 백오피스를 만드는 것이다.

## Admin Principles

- 메인 사용자 콘솔과 배포 / 권한 / 릴리스 흐름을 분리한다.
- 초기 단계에서는 React 없이 HTML/CSS/JS 멀티페이지로 정보구조와 운영 UX를 먼저 고정한다.
- 메인 앱의 도메인 모델을 기준으로 하되, 관리자 화면은 집계 / 승인 / 정책 / 모니터링 중심으로 재구성한다.
- NORDR_CMS 계열의 밝은 캔버스 + 짙은 고정 사이드바 + 조밀한 카드/테이블 UX를 유지한다.

## Information Architecture

## 1. 운영 대시보드

- 전체 시설 상태 요약
- 긴급 알림 우선순위
- 오늘 작업 / 수확 / 유지보수 현황
- 자동화 정상 수행률
- 주요 지표 추세

## 2. 구역 운영

- 구역별 온도 / 습도 / EC / pH / 광량 상태
- 장비 동작 상태와 수동 개입 필요 구역
- 이상 편차 발생 구역 정렬
- 최근 조치 내역

## 3. 작물 관리

- 재배 배치 목록
- 생육 단계 / 예상 수확일 / 실제 수확량
- 배치별 이슈 기록
- 재파종 / 폐기 / 레시피 변경 이력

## 4. 알림 센터

- 긴급 / 위험 / 경고 / 정보 레벨 알림
- 확인 / 진행중 / 해결 상태
- 알림 원인, 영향 구역, 권장 조치
- 자동 티켓 / 작업 생성 연결

## 5. 운영 설정

- 공지 / 운영 메시지
- 자동화 정책 요약
- 리포트 배포 규칙
- 기본 임계값, 운영 기준, 에스컬레이션 정책

## Phase 2 Candidate Menus

현재 메인 `Doctorgarden` 가 이미 가진 범위를 고려하면, 아래 메뉴는 2차 확장 후보로 보는 것이 맞다.

- 장치 관리
- 센서 관리
- 레시피 관리
- 사용자 / 권한
- SaaS 관리
- 지원 / 로그

## Suggested Data Domains

- farms
- zones
- zone_metrics
- devices
- sensors
- nutrient_tanks
- crop_batches
- harvest_records
- alerts
- tasks
- automations
- reports
- admin_users
- audit_logs

## UI Direction

- 리스트 우선, 상세는 별도 카드나 후속 페이지에서 확장
- 현장 운영자가 즉시 판단해야 하는 값은 표와 배지 중심으로 노출
- 그래프보다 "즉시 액션 가능한 상태" 를 먼저 보여준다
- 색은 경보 레벨과 상태 전환에만 강하게 사용한다

## Immediate Next Build Target

첫 실제 구현 타깃은 아래 순서가 적절하다.

1. `zones.html` 를 메인 `ZoneOperations`, `Environment`, `DeviceManagement` 정보를 합친 운영 관제 화면으로 고도화
2. `alerts.html` 를 메인 `Alerts` 의 상태 / 심각도 필터 구조에 맞춰 상세화
3. `crops.html` 를 메인 `CropManagement` 데이터 모델에 맞춰 배치/수확 중심으로 확장
4. 이후 관리자 API 또는 메인 서비스 API 연동 전략 수립
