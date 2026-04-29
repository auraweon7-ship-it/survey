# 배포 가이드

## Railway 배포 단계별 가이드

### 1단계: GitHub 저장소 생성

```bash
# Git 초기화
git init
git add .
git commit -m "Initial commit: AI Competency Survey System"

# GitHub 저장소 연결
git remote add origin https://github.com/YOUR_USERNAME/ai-competency-survey.git
git branch -M main
git push -u origin main
```

### 2단계: Railway 계정 생성

1. https://railway.app 접속
2. "Start a New Project" 클릭
3. "Deploy from GitHub repo" 선택
4. GitHub 저장소 연결 및 선택

### 3단계: 환경 변수 설정

Railway 대시보드에서:
1. Variables 탭 클릭
2. 다음 변수 추가:
   - `ADMIN_PASSWORD`: 관리자 비밀번호 (강력한 비밀번호 설정)

### 4단계: 자동 배포

- GitHub에 push하면 자동으로 Railway에 배포됩니다
- 배포 로그는 Railway 대시보드에서 실시간 확인 가능

### 5단계: 도메인 설정

1. Settings 탭 클릭
2. "Generate Domain" 클릭
3. 생성된 도메인 확인 (예: `your-app.up.railway.app`)

## 로컬 테스트

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 브라우저에서 확인
open http://localhost:3000
```

## 데이터 백업

```bash
# Railway CLI 설치
npm install -g @railway/cli

# Railway 로그인
railway login

# 프로젝트 연결
railway link

# 데이터 다운로드
railway run cat data/responses.json > backup.json
```

## 문제 해결

### 배포 실패 시
1. Railway 로그 확인
2. package.json의 "engines" 필드 확인
3. 환경 변수 설정 확인

### 데이터 손실 방지
- 정기적으로 데이터 백업
- Railway의 Volume 기능 활용 고려

## 보안 권장사항

1. **비밀번호 강화**: 
   - 기본값(12345)에서 변경 필수
   - 8자 이상, 영문+숫자+특수문자 조합

2. **HTTPS 사용**:
   - Railway는 자동으로 HTTPS 제공

3. **정기 업데이트**:
   ```bash
   npm update
   npm audit fix
   ```

## 커스터마이징

### 설문 문항 수정
`public/js/survey.js`의 `surveyQuestions` 배열 수정

### 디자인 변경
`public/css/style.css` 파일의 `:root` 변수 수정

### 차트 커스터마이징
`public/js/admin.js`의 차트 생성 함수 수정

