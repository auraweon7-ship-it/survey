# 취준생 AI 역량 개발 실태조사 시스템

취업 준비생의 AI 역량 현황과 교육 수요를 조사하고 분석하는 웹 기반 설문조사 시스템입니다.

## 📋 주요 기능

### 설문조사 모드
- ✅ 35개 문항 (기본정보 + AI역량 + 교육수요 + 취업인식 + 정책제언)
- ✅ 실시간 진행률 표시
- ✅ 다양한 질문 유형 (선택형/척도형/서술형)
- ✅ 자동 저장 및 제출

### 관리자 분석 모드
- ✅ 비밀번호 인증 (기본값: 12345)
- ✅ 실시간 데이터 시각화 (Chart.js)
- ✅ 5개 분석 탭 (프로필/역량/교육/취업/데이터)
- ✅ CSV/Excel 다운로드
- ✅ AI 인사이트 자동 생성

## 🚀 로컬 실행

### 1. 저장소 클론
```bash
git clone https://github.com/YOUR_USERNAME/ai-competency-survey.git
cd ai-competency-survey
```

### 2. 의존성 설치
```bash
npm install
```

### 3. 서버 실행
```bash
# 프로덕션 모드
npm start

# 개발 모드 (자동 재시작)
npm run dev
```

### 4. 브라우저 접속
```
http://localhost:3000
```

## 🌐 Railway 배포

### 1. Railway CLI 설치
```bash
npm install -g @railway/cli
```

### 2. Railway 로그인
```bash
railway login
```

### 3. 프로젝트 초기화
```bash
railway init
```

### 4. 환경 변수 설정
```bash
railway variables set ADMIN_PASSWORD=your_secure_password
```

### 5. 배포
```bash
railway up
```

### 6. 도메인 확인
```bash
railway domain
```

## 📁 프로젝트 구조

```
ai-competency-survey/
├── server.js              # Express 서버
├── package.json           # Node.js 설정
├── railway.json           # Railway 배포 설정
├── .gitignore            # Git 제외 파일
├── README.md             # 프로젝트 문서
├── public/               # 정적 파일
│   ├── index.html        # 메인 HTML
│   ├── css/
│   │   └── style.css     # 스타일시트
│   └── js/
│       ├── survey.js     # 설문조사 로직
│       └── admin.js      # 관리자 로직
└── data/                 # 응답 데이터 (자동 생성)
    └── responses.json    # 응답 저장 파일
```

## 🔧 API 엔드포인트

### 공개 API
- `GET /` - 메인 페이지
- `POST /api/submit` - 설문 응답 제출
- `GET /health` - 헬스 체크

### 관리자 API
- `POST /api/admin/login` - 관리자 인증
- `GET /api/responses` - 모든 응답 조회
- `GET /api/statistics` - 통계 데이터
- `GET /api/export/csv` - CSV 다운로드

## 🔐 환경 변수

| 변수명 | 설명 | 기본값 |
|--------|------|--------|
| `PORT` | 서버 포트 | 3000 |
| `ADMIN_PASSWORD` | 관리자 비밀번호 | 12345 |

Railway에서 환경 변수 설정:
```bash
railway variables set ADMIN_PASSWORD=your_password
```

## 📊 설문 문항 구성 (35개)

### 1. 기본 정보 (7문항)
- 학년/졸업 여부
- 전공 계열
- 희망 취업 분야
- 취업 준비 기간
- 성별, 연령대, 거주 지역

### 2. AI 역량 현황 (12문항)
- AI 지식 수준
- AI 도구 사용 경험 (복수선택)
- 주 사용 AI 도구 및 빈도
- AI 활용 분야 (복수선택)
- AI 학습 경로
- AI 활용 시 어려움
- AI 윤리 인식
- 포트폴리오/자격증 보유
- 자가 평가

### 3. AI 교육 수요 (8문항)
- 교육 필요성 인식
- 희망 학습 내용
- 선호 교육 방식
- 적정 교육 기간/시간
- 교육비 지불 의향
- 교육 참여 장애 요인

### 4. 취업 시장 인식 (6문항)
- AI 역량이 취업에 미치는 영향
- 희망 직무에서 AI 활용 가능성
- 기업의 AI 역량 요구 체감도
- 연봉 상승 기대치
- AI 직무 전환 의향
- 향후 학습 계획

### 5. 정책 수요 (2문항)
- 필요 지원 영역
- 추가 의견

## 🛠 기술 스택

### Backend
- Node.js + Express
- File-based JSON storage

### Frontend
- Vanilla JavaScript
- Chart.js (데이터 시각화)
- Font Awesome (아이콘)
- Pretendard 폰트

### Deployment
- Railway (호스팅)
- GitHub (버전 관리)

## 📈 데이터 관리

응답 데이터는 `data/responses.json` 파일에 JSON 형식으로 저장됩니다.

### 데이터 백업
```bash
# Railway에서 데이터 다운로드
railway run cat data/responses.json > backup.json

# 로컬에서 백업
cp data/responses.json backup_$(date +%Y%m%d).json
```

### 데이터 초기화
```bash
echo "[]" > data/responses.json
```

## 🔒 보안 고려사항

1. **비밀번호 변경**: 배포 전 반드시 `ADMIN_PASSWORD` 환경 변수 설정
2. **HTTPS**: Railway는 자동으로 HTTPS 제공
3. **데이터 백업**: 정기적으로 데이터 백업 권장
4. **입력 검증**: 클라이언트/서버 양쪽에서 검증

## 📝 라이센스

MIT License

## 👤 개발자

**박정원 교수**
- 소속: 한국외국어대학교 중국언어문화학부
- Email: park9626@hanmail.net

## 🙋‍♂️ 기여 방법

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 문의

이슈 및 문의사항은 GitHub Issues를 이용해주세요.

---

**Made with ❤️ for Job Seekers' AI Competency Development**
