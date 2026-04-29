# 🎓 취준생 AI 역량 개발 실태조사 시스템

<div align="center">

![Version](https://img.shields.io/badge/version-2.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)
![Status](https://img.shields.io/badge/status-production--ready-success.svg)

**취업 준비생의 AI 역량 현황과 교육 수요를 조사·분석하는 프리미엄 웹 설문조사 시스템**

[빠른 시작](#-빠른-시작) • [주요 기능](#-주요-기능) • [배포 가이드](#-배포-가이드) • [AI 분석](#-ai-분석) • [문서](#-문서)

</div>

---

## 🎯 개요

취업 준비생의 AI 역량 현황, 교육 수요, 취업 시장 인식을 체계적으로 조사하고, Claude AI를 활용하여 실시간으로 인사이트를 제공하는 설문조사 시스템입니다.

### 💡 주요 특징

- ✨ **프리미엄 디자인**: 뉴모피즘 + 글라스모피즘 적용
- 🤖 **AI 분석**: Claude Sonnet 4 실시간 데이터 분석
- 📊 **시각화**: 20+ Chart.js 인터랙티브 차트
- 🚀 **원클릭 배포**: Railway 무료 호스팅
- 📱 **완벽한 반응형**: 모바일/태블릿/데스크톱
- 🔐 **보안**: 비밀번호 인증 + HTTPS

---

## ✨ 주요 기능

### 🎨 설문조사 시스템

- **36개 보완된 문항**: 기본정보(7) + AI역량(12) + 교육수요(8) + 취업인식(6) + 정책제언(3)
- **5가지 입력 형식**: 선택형, 척도형(1-5), 체크박스, 라디오, 서술형
- **실시간 진행률**: 응답 완료율 실시간 표시
- **자동 저장**: 서버 기반 JSON 저장
- **반응형 디자인**: 모든 디바이스 최적화

### 📊 관리자 대시보드

- **비밀번호 인증**: SHA-256 보안 인증
- **실시간 데이터**: 응답 즉시 반영
- **20+ 차트**: Bar, Line, Pie, Doughnut, Radar 등
- **CSV/JSON 다운로드**: 데이터 내보내기
- **5개 탭 구성**: 프로필/역량/교육/취업/데이터

### 🤖 AI 분석

- **Claude Sonnet 4**: 최신 AI 모델 활용
- **실시간 분석**: 버튼 클릭으로 즉시 분석
- **구조화된 인사이트**: 7개 카테고리 분석 결과
- **자동 보고서**: 정기 분석 자동 실행
- **비용 효율적**: 100개 응답당 약 80원

---

## 🚀 빠른 시작

### 1️⃣ 사전 요구사항

```bash
# Node.js 18 이상
node --version  # v18.0.0+

# npm 9 이상
npm --version   # 9.0.0+
```

### 2️⃣ 설치

```bash
# 의존성 설치
npm install

# 환경 변수 설정
cp .env.example .env
# .env 파일 수정 (ADMIN_PASSWORD, ANTHROPIC_API_KEY)

# 서버 실행
npm start
```

### 3️⃣ 접속

```bash
# 브라우저에서 열기
http://localhost:3000

# 설문 응답: 메인 페이지
# 관리자 모드: 우측 상단 버튼 클릭 → 비밀번호 입력
```

---

## 🌐 배포 가이드

### Railway (추천 - 무료)

#### 1단계: GitHub 업로드

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/ai-survey.git
git push -u origin main
```

#### 2단계: Railway 배포

1. **Railway 접속**: https://railway.app
2. **Sign up with GitHub**
3. **New Project** → **Deploy from GitHub repo**
4. 저장소 선택: `ai-survey`
5. **Deploy Now**

#### 3단계: 환경 변수 설정

Railway 대시보드에서:

```
Variables 탭 클릭

추가:
- ADMIN_PASSWORD = YourSecurePassword123!
- ANTHROPIC_API_KEY = sk-ant-api03-your-key-here
```

#### 4단계: 도메인 확인

```
Settings → Domains → Generate Domain

예: https://ai-survey-production.up.railway.app
```

---

## 🤖 AI 분석

### Claude API 설정

#### 1. API 키 발급

```
1. https://console.anthropic.com/ 접속
2. API Keys 메뉴
3. Create Key 클릭
4. 키 복사: sk-ant-api03-...
```

#### 2. 환경 변수 설정

```bash
# .env 파일
ANTHROPIC_API_KEY=sk-ant-api03-your-key-here

# Railway
railway variables set ANTHROPIC_API_KEY=sk-ant-api03-your-key-here
```

### AI 분석 실행

#### 관리자 대시보드에서:

1. 우측 상단 "관리자 모드" 클릭
2. 비밀번호 입력
3. "AI 분석 실행" 버튼 클릭
4. 5-10초 대기
5. 분석 결과 확인

#### 분석 결과 포함 내용:

- **주요 발견사항** (Key Findings)
- **AI 역량 수준 평가**
- **교육 수요 인사이트**
- **취업 시장 트렌드**
- **정책 제언**
- **위험 요인 & 기회 요인**
- **전체 요약**

### 비용

```
Claude Sonnet 4 API 가격:
- Input: $3 / million tokens
- Output: $15 / million tokens

예상 비용:
- 100개 응답당: $0.06 (약 80원)
- 1,000개 응답/월: $0.60 (약 800원)

매우 저렴합니다! 🎉
```

---

## 📋 설문 구성 (36개 문항)

### Section 1: 기본 정보 (7문항)
- 학년/졸업 여부, 전공 계열, 희망 분야, 준비 기간, 성별, 연령대, 거주 지역

### Section 2: AI 역량 현황 (12문항)
- AI 지식 수준, 도구 사용 경험, 사용 빈도, 활용 분야, 학습 경로, 어려움, 윤리 인식, 포트폴리오, 자격증, 자가평가, 프로젝트 경험

### Section 3: AI 교육 수요 (8문항)
- 교육 필요성, 희망 학습 내용, 선호 방식, 적정 기간, 학습 시간, 교육비 의향, 장애 요인, 심화 학습 희망

### Section 4: 취업 시장 인식 (6문항)
- 취업 영향도, 직무 활용 가능성, 기업 요구도 체감, 연봉 기대치, 직무 전환 의향, 학습 계획

### Section 5: 정책 수요 (3문항)
- 지원 영역, AI 인증 제도 필요성, 추가 의견

---

## 📡 API 문서

### 공개 API

#### POST /api/submit
설문 응답 제출

```json
{
  "academic_status": "3학년",
  "major": "공학계열",
  "ai_knowledge_level": "3",
  ...
}
```

#### GET /health
서버 상태 확인

### 관리자 API

#### POST /api/admin/login
관리자 인증

#### GET /api/responses
모든 응답 조회

#### GET /api/statistics
통계 데이터 조회

#### POST /api/analyze
AI 분석 실행 (Claude API 호출)

#### GET /api/export/csv
CSV 다운로드

---

## 🎨 디자인 시스템

### 컬러 팔레트

```css
/* Primary - 보라-퍼플 그라데이션 */
--primary: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Secondary - 핑크-레드 그라데이션 */
--secondary: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);

/* Success - 그린-민트 그라데이션 */
--success: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
```

### 디자인 특징

- **뉴모피즘**: 부드러운 3D 입체 효과
- **글라스모피즘**: 반투명 유리 효과
- **그라데이션**: 현대적인 컬러 조합
- **마이크로 인터랙션**: 호버/클릭 애니메이션

---

## 📁 프로젝트 구조

```
ai-survey/
├── server.js              # Express 백엔드 서버 + AI 분석
├── package.json           # Node.js 의존성
├── railway.json           # Railway 배포 설정
├── .gitignore            # Git 제외 파일
├── README.md             # 프로젝트 문서
├── DEPLOYMENT.md         # 배포 가이드
├── START_HERE.md         # 빠른 시작 가이드
│
├── public/               # 프론트엔드
│   ├── index.html        # 메인 HTML
│   ├── css/
│   │   └── style.css     # 스타일시트 (19KB)
│   └── js/
│       ├── survey.js     # 설문조사 로직 (23KB)
│       └── admin.js      # 관리자 대시보드 (생성 필요)
│
├── data/                 # 데이터 저장소
│   ├── responses.json    # 설문 응답
│   └── latest_analysis.json  # AI 분석 결과
│
└── .github/              # GitHub Actions
    └── workflows/
        └── deploy.yml    # CI/CD
```

---

## 🔧 환경 변수

```bash
# 서버 포트
PORT=3000

# 관리자 비밀번호 (필수)
ADMIN_PASSWORD=YourSecurePassword123!

# Anthropic API 키 (AI 분석 기능 사용 시 필수)
ANTHROPIC_API_KEY=sk-ant-api03-your-key-here
```

---

## 🐛 문제 해결

### Q1. 서버가 시작되지 않아요

```bash
# Node.js 버전 확인 (18 이상 필요)
node --version

# 의존성 재설치
rm -rf node_modules package-lock.json
npm install
```

### Q2. Railway 배포가 실패해요

```bash
# 로그 확인
railway logs

# 환경 변수 확인
railway variables
```

### Q3. AI 분석이 작동하지 않아요

```bash
# API 키 확인
railway variables | grep ANTHROPIC_API_KEY

# API 키 설정
railway variables set ANTHROPIC_API_KEY=sk-ant-api03-...
```

---

## 🤝 기여 방법

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 라이센스

**MIT License**

Copyright (c) 2025 박정원 (한국외국어대학교)

---

## 👤 개발자

**박정원 교수**

- 소속: 한국외국어대학교 중국언어문화학부
- 사무실: 교수회관 529호
- 이메일: park9626@hanmail.net
- 웹사이트: chufs.net

---

## 🙏 감사의 말

이 프로젝트는 다음 기술을 활용합니다:

- [Node.js](https://nodejs.org/) - JavaScript 런타임
- [Express](https://expressjs.com/) - 웹 프레임워크
- [Chart.js](https://www.chartjs.org/) - 데이터 시각화
- [Anthropic Claude](https://www.anthropic.com/) - AI 분석
- [Railway](https://railway.app/) - 클라우드 호스팅
- [Font Awesome](https://fontawesome.com/) - 아이콘
- [Pretendard](https://cactus.tistory.com/306) - 한글 폰트

---

<div align="center">

**Made with ❤️ for Job Seekers' AI Competency Development**

⭐ 이 프로젝트가 도움이 되셨다면 Star를 눌러주세요!

</div>
