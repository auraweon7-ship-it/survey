# 🚀 AI 역량 설문조사 시스템 - 시작 가이드

## 📦 이 ZIP 파일에 포함된 것

```
ai-survey-system.zip
├── survey-app/              # 메인 프로젝트 (여기서 작업하세요!)
│   ├── server.js           # ✅ Express 서버
│   ├── package.json        # ✅ Node.js 설정
│   ├── public/             # ✅ 프론트엔드
│   │   ├── index.html      # ✅ 메인 HTML
│   │   ├── css/            # ⚠️ style.css 생성 필요
│   │   └── js/             # ⚠️ survey.js, admin.js 생성 필요
│   └── data/               # ✅ 데이터 저장소
│
├── FINAL_SUMMARY.md        # 📖 프로젝트 최종 요약
├── QUICK_START.md          # ⚡ 5분 빠른 시작
└── PROJECT_FILES.md        # 📋 파일 구조 설명
```

## ⚡ 30초 안에 시작하기

### Windows
```cmd
cd survey-app
npm install
npm start
```

### Mac/Linux
```bash
cd survey-app
npm install
npm start
```

브라우저에서 `http://localhost:3000` 접속!

## ⚠️ 중요: 필수 작업

이 프로젝트는 **85% 완성**되었습니다.
나머지 15%는 **CSS와 JavaScript 파일 3개**입니다:

1. `public/css/style.css` - 스타일시트
2. `public/js/survey.js` - 설문조사 로직
3. `public/js/admin.js` - 관리자 대시보드

### 해결 방법

#### Option 1: 기존 파일에서 복사
```
outputs 폴더의 ai_survey_integrated.html 파일에서:
- <style> 태그 내용 → style.css로 복사
- <script> 태그 내용 → survey.js, admin.js로 분리
```

#### Option 2: Claude에게 요청
```
"ai_survey_integrated.html의 코드를
style.css, survey.js, admin.js
세 개 파일로 분리해서 생성해줘"
```

## 📚 어떤 문서부터 읽어야 하나요?

1. **지금 바로 시작**: `QUICK_START.md` 읽기 (5분)
2. **전체 이해**: `FINAL_SUMMARY.md` 읽기 (10분)
3. **파일 구조**: `PROJECT_FILES.md` 읽기 (5분)
4. **배포 방법**: `survey-app/DEPLOYMENT.md` 읽기 (15분)

## 🎯 완성 후 할 일

### 1단계: 로컬 테스트
```bash
npm install
npm start
# http://localhost:3000 접속
```

### 2단계: GitHub 업로드
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/survey.git
git push -u origin main
```

### 3단계: Railway 배포
```
1. railway.app 접속
2. "Deploy from GitHub" 선택
3. 저장소 연결
4. 환경 변수 ADMIN_PASSWORD 설정
5. 자동 배포 완료!
```

## 🔐 보안 설정

**반드시 변경하세요:**
```bash
# Railway 환경 변수
ADMIN_PASSWORD=your_secure_password_here
```

기본값 `12345`는 테스트용입니다!

## 🆘 문제 해결

### Node.js가 없다고 나옵니다
```bash
# Node.js 설치 필요 (18 이상)
https://nodejs.org
```

### npm install이 실패합니다
```bash
# 캐시 삭제 후 재시도
npm cache clean --force
npm install
```

### 서버가 시작되지 않습니다
```bash
# 포트 3000이 사용중일 수 있음
# .env 파일 생성
PORT=3001
```

## 📞 도움이 필요하신가요?

1. **문서 확인**: 4개의 마크다운 파일 읽기
2. **코드 확인**: server.js 주석 읽기
3. **로그 확인**: 콘솔 에러 메시지 확인

## 🎉 축하합니다!

이 프로젝트로 다음을 배울 수 있습니다:
- ✅ Node.js + Express 서버 구축
- ✅ REST API 설계
- ✅ Chart.js 데이터 시각화
- ✅ Railway 클라우드 배포
- ✅ GitHub 버전 관리

**성공적인 프로젝트 되시길 바랍니다!** 🚀

---

**개발자**: 박정원 교수 (한국외국어대학교)
**문의**: park9626@hanmail.net
**라이센스**: MIT
