# doctorgarden-admin

`닥터가든` 관리자 시스템 전용 저장소입니다.

기술 원칙:

- 메인 서비스 저장소와 분리된 독립 관리자 레포지토리
- React 없이 HTML/CSS/JS 기반 멀티페이지 구조
- `NORDR_CMS` 계열의 밝은 운영 UI 언어를 닥터가든 도메인에 맞춰 적용

## 실행

```bash
npm install
npm run dev
```

기본 로컬 URL:

- 로그인: `http://127.0.0.1:3004/`
- 대시보드: `http://127.0.0.1:3004/dashboard.html`
- 구역 운영: `http://127.0.0.1:3004/zones.html`

## 페이지 구성

- `index.html`: 로그인
- `dashboard.html`: 운영 대시보드
- `zones.html`: 구역 운영 현황
- `crops.html`: 작물 및 수확 관리
- `alerts.html`: 알림 및 이상 징후 센터
- `operations.html`: 운영 설정
