# Doctorgarden Admin Development Plan

## Current Status

- 독립 저장소 생성 완료
- GitHub 원격 생성 및 `main` 푸시 완료
- 정적 관리자 멀티페이지 초안 구성 완료
- `vite@6.4.1` 로 보안 패치 완료
- `npm run build` 검증 완료

## Phase 1. Static Admin Foundation

목표:
운영 정보구조와 화면 언어를 고정하고, 이후 API 연결 전까지도 데모 가능한 관리자 골격을 만든다.

작업:

- 공통 레이아웃 / 사이드바 / 상단바 유지
- 각 페이지별 더 실제적인 표, 상태 배지, 필터, 우선순위 블록 구성
- 메인 앱 도메인과 용어 정렬

완료 기준:

- 로그인 / 대시보드 / 구역 운영 / 작물 관리 / 알림 센터 / 운영 설정 흐름이 자연스럽다
- 더미 데이터라도 실제 운영 판단에 가까운 정보를 제공한다

## Phase 2. Data Contract Definition

목표:
관리자에서 필요로 하는 데이터 구조를 먼저 명확히 정의한다.

작업:

- 화면별 필요한 엔터티 목록화
- 목록 / 상세 / 상태 변경 / 필터링 요구사항 정리
- 메인 `Doctorgarden` 와 공유 가능한 API 범위와 관리자 전용 API 범위 구분

산출물:

- `docs/admin-api-outline.md`
- 화면별 데이터 요구사항 표

## Phase 3. API Integration

목표:
정적 관리자 화면을 실제 데이터와 연결한다.

작업:

- 로그인 / 세션 확인
- 대시보드 요약 데이터
- 구역 상태 목록
- 알림 목록 / 확인 처리
- 작물 배치 목록 / 상태 변경

## Phase 4. Admin-only Capabilities

목표:
메인 운영 UI에는 없는 관리자 기능을 추가한다.

후보:

- 운영 공지 관리
- 임계값 정책 관리
- 관리자 계정 / 권한
- 감사 로그
- SaaS 테넌트 관리

## Recommended Next Task

다음 구현은 `zones.html` 고도화가 가장 효율적이다.

이유:

- 메인 앱의 `ZoneOperations`, `Environment`, `DeviceManagement` 를 한 화면으로 요약해 관리자 가치가 가장 빨리 생긴다.
- 관리자와 현장 운영 UI의 차별점을 만들기 쉽다.
- 이후 API 연동 시에도 핵심 데이터 스키마 정의가 빨라진다.
