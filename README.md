# Field-i Smart Farm Demo

스마트팜의 농장 탐색, 작물 상태 모니터링, 가상 로드뷰, 농장 프로필 흐름을 한 화면에서 체험할 수 있도록 만든 React 기반 포트폴리오 데모입니다.

- **팀 성과** · 2026 Spark Design Awards Spring Student Finalist (FieldEye). [Spark 공식 갤러리](https://galleries.sparkawards.com/gallery?comp=1107&entry=8b9186a3-275c-49d2-822a-2f9718523f7&year=2026)
- **담당** · React로 농장 탐색, 구역별 상태 상세, 가상 로드뷰를 확인할 수 있는 웹 데모 구현

## Highlights

- 모바일 중심 스마트팜 사용자 흐름
- 농장·작물·환경 상태 대시보드
- 구역별 생육 상태와 가상 로드뷰 탐색
- 농장 프로필과 커뮤니티 피드 UI
- PWA 메타데이터와 반응형 화면

## Privacy-safe portfolio version

이 저장소는 공개 포트폴리오용으로 별도 정리한 버전입니다.

- 실제 팀원 얼굴 사진을 익명 일러스트로 대체
- 실명, 개인 이메일, 상세 주소 제거
- 모든 사용자와 농장은 `데모 농부`, `샘플 농장`으로 표시
- 원본 현장 사진과 대용량 로드뷰 이미지를 자체 제작 플레이스홀더로 대체
- 빌드 결과, 배포 서비스 메타데이터, 중복 백업 파일 제외

화면의 인물, 농장, 주소, 센서값, 게시물은 모두 기능 설명을 위한 가상 데이터입니다.

## Tech stack

- React
- Vite
- JavaScript / CSS

## Run locally

```bash
npm install
npm run dev
```

프로덕션 빌드 확인:

```bash
npm run build
```

## Repository structure

```text
.
├── public/             # icons and privacy-safe demo assets
├── src/
│   ├── App.jsx         # main prototype screens and interactions
│   ├── App.css
│   ├── demo-avatar.svg
│   └── main.jsx
├── package.json
└── vite.config.js
```

## Scope

이 저장소는 UI/UX와 서비스 콘셉트 검증을 위한 프런트엔드 프로토타입입니다. 실제 얼굴 인식, 센서 연동, 결제 또는 운영 데이터 처리는 포함하지 않습니다.

