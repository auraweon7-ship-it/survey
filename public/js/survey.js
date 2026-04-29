// ==========================================
// 설문조사 시스템 - 36개 문항
// ==========================================

// 설문 문항 데이터
const surveyQuestions = [
    // ===== Section 1: 기본 정보 (7문항) =====
    {
        section: '기본 정보',
        sectionIcon: 'fa-user',
        questions: [
            {
                id: 'academic_status',
                type: 'select',
                label: '학년 또는 졸업 여부',
                required: true,
                options: ['1학년', '2학년', '3학년', '4학년', '졸업', '휴학']
            },
            {
                id: 'major',
                type: 'select',
                label: '전공 계열',
                required: true,
                options: ['인문계열', '사회계열', '공학계열', '자연계열', '예체능계열', '의약계열', '교육계열', '기타']
            },
            {
                id: 'desired_field',
                type: 'select',
                label: '희망 취업 분야',
                required: true,
                options: ['IT/소프트웨어', '제조/생산', '금융/보험', '유통/서비스', '교육', '공공기관', '의료/바이오', '미디어/콘텐츠', '기타']
            },
            {
                id: 'job_prep_period',
                type: 'select',
                label: '취업 준비 기간',
                required: true,
                options: ['6개월 미만', '6개월~1년', '1년~2년', '2년 이상']
            },
            {
                id: 'gender',
                type: 'radio',
                label: '성별',
                required: false,
                options: ['남성', '여성', '응답 안 함']
            },
            {
                id: 'age_group',
                type: 'select',
                label: '연령대',
                required: true,
                options: ['20세 미만', '20-24세', '25-29세', '30세 이상']
            },
            {
                id: 'region',
                type: 'select',
                label: '거주 지역',
                required: true,
                options: ['서울', '경기/인천', '부산/울산/경남', '대구/경북', '광주/전남', '대전/충남/세종', '충북', '전북', '강원', '제주']
            }
        ]
    },
    
    // ===== Section 2: AI 역량 현황 (12문항) =====
    {
        section: 'AI 역량 현황',
        sectionIcon: 'fa-brain',
        questions: [
            {
                id: 'ai_knowledge_level',
                type: 'scale',
                label: 'AI에 대한 지식 수준은 어느 정도인가요?',
                required: true,
                scaleLabels: ['전혀 모름', '초급', '중급', '고급', '전문가']
            },
            {
                id: 'ai_tools_used',
                type: 'checkbox',
                label: '사용해 본 AI 도구를 모두 선택하세요',
                required: false,
                options: ['ChatGPT', 'Claude', 'Gemini', 'GitHub Copilot', 'Midjourney', 'DALL-E', 'Notion AI', '사용 경험 없음']
            },
            {
                id: 'main_ai_tool',
                type: 'select',
                label: '주로 사용하는 AI 도구',
                required: true,
                options: ['ChatGPT', 'Claude', 'Gemini', 'GitHub Copilot', 'Notion AI', '기타', '사용 안 함']
            },
            {
                id: 'ai_usage_frequency',
                type: 'radio',
                label: 'AI 도구 사용 빈도',
                required: true,
                options: ['거의 매일', '주 2-3회', '주 1회', '월 1-2회', '거의 안 함']
            },
            {
                id: 'ai_usage_areas',
                type: 'checkbox',
                label: 'AI를 주로 활용하는 분야 (복수선택)',
                required: false,
                options: ['학습/공부', '과제/리포트', '코딩', '취업 준비', '자료 조사', '번역', '창작 활동', '기타']
            },
            {
                id: 'ai_learning_path',
                type: 'radio',
                label: 'AI를 어떻게 학습했나요?',
                required: true,
                options: ['독학(유튜브, 블로그)', '정규 수업', '온라인 강의', '부트캠프', '학습하지 않음']
            },
            {
                id: 'ai_difficulties',
                type: 'checkbox',
                label: 'AI 활용 시 어려운 점 (복수선택)',
                required: false,
                options: ['프롬프트 작성', '결과 검증', '윤리적 사용', '비용', '기술 이해', '어려움 없음']
            },
            {
                id: 'ai_ethics_awareness',
                type: 'scale',
                label: 'AI 윤리에 대한 인식 수준',
                required: true,
                scaleLabels: ['전혀 모름', '조금 알음', '보통', '잘 알고 있음', '매우 잘 알고 있음']
            },
            {
                id: 'ai_portfolio',
                type: 'radio',
                label: 'AI 활용 포트폴리오가 있나요?',
                required: true,
                options: ['있음', '준비 중', '없음']
            },
            {
                id: 'ai_certification',
                type: 'radio',
                label: 'AI 관련 자격증/수료증 보유',
                required: true,
                options: ['있음', '준비 중', '없음']
            },
            {
                id: 'ai_self_assessment',
                type: 'scale',
                label: '본인의 AI 역량 자가평가',
                required: true,
                scaleLabels: ['매우 부족', '부족', '보통', '우수', '매우 우수']
            },
            {
                id: 'ai_project_experience',
                type: 'textarea',
                label: 'AI를 활용한 프로젝트 경험이 있다면 간단히 설명해주세요',
                required: false,
                placeholder: '예: ChatGPT를 활용한 마케팅 캠페인 기획, AI 이미지 생성 도구로 브랜드 디자인 작업 등'
            }
        ]
    },
    
    // ===== Section 3: AI 교육 수요 (8문항) =====
    {
        section: 'AI 교육 수요',
        sectionIcon: 'fa-graduation-cap',
        questions: [
            {
                id: 'education_necessity',
                type: 'scale',
                label: 'AI 교육의 필요성을 얼마나 느끼나요?',
                required: true,
                scaleLabels: ['전혀 필요 없음', '별로 필요 없음', '보통', '필요함', '매우 필요함']
            },
            {
                id: 'desired_learning',
                type: 'checkbox',
                label: '학습하고 싶은 AI 기술 (복수선택)',
                required: false,
                options: ['프롬프트 엔지니어링', 'AI 코딩 도구', '이미지 생성 AI', '데이터 분석', 'AI 윤리', 'ChatGPT 고급 활용', '기타']
            },
            {
                id: 'preferred_method',
                type: 'radio',
                label: '선호하는 교육 방식',
                required: true,
                options: ['온라인 강의', '오프라인 수업', '부트캠프', '1:1 멘토링', '자율 학습']
            },
            {
                id: 'education_duration',
                type: 'select',
                label: '적정 교육 기간',
                required: true,
                options: ['1주일 이하', '2주~1개월', '1~3개월', '3~6개월', '6개월 이상']
            },
            {
                id: 'study_hours_per_week',
                type: 'select',
                label: '주당 학습 가능 시간',
                required: true,
                options: ['5시간 미만', '5~10시간', '10~20시간', '20시간 이상']
            },
            {
                id: 'tuition_willingness',
                type: 'select',
                label: '교육비 지불 의향 (월)',
                required: true,
                options: ['무료만 가능', '~10만원', '10~30만원', '30~50만원', '50만원 이상']
            },
            {
                id: 'education_barriers',
                type: 'checkbox',
                label: '교육 참여 장애 요인 (복수선택)',
                required: false,
                options: ['시간 부족', '비용', '정보 부족', '필요성 못 느낌', '장애 요인 없음']
            },
            {
                id: 'advanced_ai_tool',
                type: 'textarea',
                label: '심화 학습을 원하는 AI 도구나 기술이 있다면 자유롭게 작성해주세요',
                required: false,
                placeholder: '예: GPT-4 API 활용, Stable Diffusion 커스터마이징, LangChain 등'
            }
        ]
    },
    
    // ===== Section 4: 취업 시장 인식 (6문항) =====
    {
        section: '취업 시장 인식',
        sectionIcon: 'fa-briefcase',
        questions: [
            {
                id: 'ai_impact_on_job',
                type: 'scale',
                label: 'AI 역량이 취업에 미치는 영향',
                required: true,
                scaleLabels: ['전혀 영향 없음', '별로 없음', '보통', '영향 있음', '매우 큰 영향']
            },
            {
                id: 'job_ai_possibility',
                type: 'scale',
                label: '희망 직무에서 AI 활용 가능성',
                required: true,
                scaleLabels: ['전혀 없음', '낮음', '보통', '높음', '매우 높음']
            },
            {
                id: 'company_ai_demand',
                type: 'scale',
                label: '기업이 AI 역량을 요구한다고 느끼는 정도',
                required: true,
                scaleLabels: ['전혀 안 느낌', '별로 안 느낌', '보통', '느낌', '매우 강하게 느낌']
            },
            {
                id: 'salary_expectation',
                type: 'select',
                label: 'AI 역량 보유 시 예상 연봉 상승폭',
                required: true,
                options: ['차이 없음', '~5%', '5~10%', '10~20%', '20% 이상']
            },
            {
                id: 'ai_job_switch',
                type: 'radio',
                label: 'AI 관련 직무로 전환할 의향',
                required: true,
                options: ['있음', '고려 중', '없음']
            },
            {
                id: 'future_learning_plan',
                type: 'radio',
                label: '향후 1년 내 AI 학습 계획',
                required: true,
                options: ['확실히 있음', '고려 중', '아직 없음']
            }
        ]
    },
    
    // ===== Section 5: 정책 수요 (2문항) =====
    {
        section: '정책 수요 및 제언',
        sectionIcon: 'fa-tasks',
        questions: [
            {
                id: 'support_areas',
                type: 'checkbox',
                label: '정부/대학에 바라는 지원 영역 (복수선택)',
                required: false,
                options: ['무료 교육 프로그램', 'AI 도구 라이선스 지원', '실습 환경 제공', '취업 연계', '자격증 지원', '멘토링', '기타']
            },
            {
                id: 'additional_comments',
                type: 'textarea',
                label: 'AI 교육 및 취업 지원에 대한 추가 의견',
                required: false,
                placeholder: '자유롭게 의견을 남겨주세요'
            }
        ]
    }
];

// 전역 변수
let currentSection = 0;
let formData = {};

// 페이지 로드 시 실행
document.addEventListener('DOMContentLoaded', function() {
    renderSurvey();
    setupFormListeners();
});

// 설문 렌더링
function renderSurvey() {
    const container = document.getElementById('surveyContainer');
    container.innerHTML = '';
    
    surveyQuestions.forEach((section, sectionIndex) => {
        const sectionCard = document.createElement('div');
        sectionCard.className = 'survey-card';
        sectionCard.dataset.section = sectionIndex;
        
        let html = `
            <h2 class="section-title">
                <i class="fas ${section.sectionIcon}"></i>
                ${section.section}
            </h2>
        `;
        
        section.questions.forEach(q => {
            html += renderQuestion(q);
        });
        
        sectionCard.innerHTML = html;
        container.appendChild(sectionCard);
    });
}

// 질문 렌더링
function renderQuestion(q) {
    let html = `<div class="question-group">`;
    html += `<label class="question-label">
        ${q.label}
        ${q.required ? '<span class="required">*</span>' : ''}
    </label>`;
    
    if (q.description) {
        html += `<p class="question-description">${q.description}</p>`;
    }
    
    switch(q.type) {
        case 'select':
            html += renderSelect(q);
            break;
        case 'radio':
            html += renderRadio(q);
            break;
        case 'checkbox':
            html += renderCheckbox(q);
            break;
        case 'scale':
            html += renderScale(q);
            break;
        case 'textarea':
            html += renderTextarea(q);
            break;
        case 'text':
            html += renderTextInput(q);
            break;
    }
    
    html += `</div>`;
    return html;
}

// Select 렌더링
function renderSelect(q) {
    let html = `<select class="form-select" id="${q.id}" ${q.required ? 'required' : ''}>`;
    html += `<option value="">선택하세요</option>`;
    q.options.forEach(opt => {
        html += `<option value="${opt}">${opt}</option>`;
    });
    html += `</select>`;
    return html;
}

// Radio 렌더링
function renderRadio(q) {
    let html = `<div class="radio-group">`;
    q.options.forEach((opt, idx) => {
        html += `
            <label class="radio-option" data-id="${q.id}-${idx}">
                <input type="radio" name="${q.id}" value="${opt}" ${q.required ? 'required' : ''}>
                <span>${opt}</span>
            </label>
        `;
    });
    html += `</div>`;
    return html;
}

// Checkbox 렌더링
function renderCheckbox(q) {
    let html = `<div class="checkbox-group">`;
    q.options.forEach((opt, idx) => {
        html += `
            <label class="checkbox-option" data-id="${q.id}-${idx}">
                <input type="checkbox" name="${q.id}" value="${opt}">
                <span>${opt}</span>
            </label>
        `;
    });
    html += `</div>`;
    return html;
}

// Scale 렌더링
function renderScale(q) {
    let html = `<div class="scale-group">`;
    for (let i = 1; i <= 5; i++) {
        html += `
            <div class="scale-option" data-id="${q.id}" data-value="${i}">
                <div class="scale-number">${i}</div>
                <div class="scale-label">${q.scaleLabels[i-1]}</div>
            </div>
        `;
    }
    html += `</div>`;
    html += `<input type="hidden" id="${q.id}" ${q.required ? 'required' : ''}>`;
    return html;
}

// Textarea 렌더링
function renderTextarea(q) {
    return `<textarea class="form-textarea" id="${q.id}" placeholder="${q.placeholder || ''}" ${q.required ? 'required' : ''}></textarea>`;
}

// Text Input 렌더링
function renderTextInput(q) {
    return `<input type="text" class="form-input" id="${q.id}" placeholder="${q.placeholder || ''}" ${q.required ? 'required' : ''}>`;
}

// 폼 리스너 설정
function setupFormListeners() {
    const form = document.getElementById('surveyForm');
    
    // 척도 선택
    document.addEventListener('click', function(e) {
        if (e.target.closest('.scale-option')) {
            const option = e.target.closest('.scale-option');
            const questionId = option.dataset.id;
            const value = option.dataset.value;
            
            // 같은 그룹의 다른 옵션 선택 해제
            document.querySelectorAll(`.scale-option[data-id="${questionId}"]`).forEach(el => {
                el.classList.remove('selected');
            });
            
            // 현재 옵션 선택
            option.classList.add('selected');
            document.getElementById(questionId).value = value;
            
            updateProgress();
        }
    });
    
    // 라디오/체크박스 선택
    document.addEventListener('change', function(e) {
        if (e.target.type === 'radio') {
            const name = e.target.name;
            document.querySelectorAll(`input[name="${name}"]`).forEach(radio => {
                radio.closest('.radio-option').classList.remove('selected');
            });
            e.target.closest('.radio-option').classList.add('selected');
            updateProgress();
        } else if (e.target.type === 'checkbox') {
            if (e.target.checked) {
                e.target.closest('.checkbox-option').classList.add('selected');
            } else {
                e.target.closest('.checkbox-option').classList.remove('selected');
            }
            updateProgress();
        } else {
            updateProgress();
        }
    });
    
    // 폼 제출
    form.addEventListener('submit', handleSubmit);
}

// 진행률 업데이트
function updateProgress() {
    const form = document.getElementById('surveyForm');
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    let completed = 0;
    
    inputs.forEach(input => {
        if (input.type === 'hidden') {
            if (input.value) completed++;
        } else if (input.type === 'radio') {
            if (document.querySelector(`input[name="${input.name}"]:checked`)) {
                // 라디오는 그룹당 한 번만 카운트
                if (input === document.querySelector(`input[name="${input.name}"]`)) {
                    completed++;
                }
            }
        } else if (input.value) {
            completed++;
        }
    });
    
    const percentage = Math.round((completed / inputs.length) * 100);
    document.getElementById('progressFill').style.width = percentage + '%';
    document.getElementById('progressPercent').textContent = percentage + '%';
}

// 폼 제출 처리
async function handleSubmit(e) {
    e.preventDefault();
    
    const submitBtn = document.querySelector('.submit-btn');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 제출 중...';
    
    try {
        // 폼 데이터 수집
        const formData = collectFormData();
        
        // 서버로 전송
        const response = await fetch('/api/submit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        const result = await response.json();
        
        if (result.success) {
            // 완료 화면 표시
            document.getElementById('surveyScreen').style.display = 'none';
            document.getElementById('completionScreen').style.display = 'block';
        } else {
            alert('응답 제출 중 오류가 발생했습니다: ' + result.message);
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> 설문 제출하기';
        }
    } catch (error) {
        console.error('제출 오류:', error);
        alert('네트워크 오류가 발생했습니다. 다시 시도해주세요.');
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> 설문 제출하기';
    }
}

// 폼 데이터 수집
function collectFormData() {
    const data = {};
    
    surveyQuestions.forEach(section => {
        section.questions.forEach(q => {
            const element = document.getElementById(q.id);
            
            if (q.type === 'checkbox') {
                const checked = Array.from(document.querySelectorAll(`input[name="${q.id}"]:checked`))
                    .map(cb => cb.value);
                data[q.id] = checked.join(', ');
            } else if (element) {
                data[q.id] = element.value;
            }
        });
    });
    
    return data;
}

// 설문 재시작
function resetSurvey() {
    document.getElementById('surveyScreen').style.display = 'block';
    document.getElementById('completionScreen').style.display = 'none';
    document.getElementById('surveyForm').reset();
    
    // 선택 상태 초기화
    document.querySelectorAll('.selected').forEach(el => {
        el.classList.remove('selected');
    });
    
    updateProgress();
    window.scrollTo(0, 0);
}

// 관리자 로그인 표시
function showAdminLogin() {
    document.getElementById('adminLoginModal').style.display = 'flex';
    document.getElementById('adminPassword').focus();
}

// 관리자 로그인 닫기
function closeAdminLogin() {
    document.getElementById('adminLoginModal').style.display = 'none';
    document.getElementById('adminPassword').value = '';
    document.getElementById('errorMessage').classList.remove('show');
}

// 관리자 로그인 처리
async function handleAdminLogin(e) {
    e.preventDefault();
    
    const password = document.getElementById('adminPassword').value;
    const errorMsg = document.getElementById('errorMessage');
    
    try {
        const response = await fetch('/api/admin/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ password })
        });
        
        const result = await response.json();
        
        if (result.success) {
            // 관리자 모드로 전환
            closeAdminLogin();
            loadAdminDashboard();
        } else {
            errorMsg.classList.add('show');
        }
    } catch (error) {
        console.error('로그인 오류:', error);
        errorMsg.textContent = '로그인 중 오류가 발생했습니다.';
        errorMsg.classList.add('show');
    }
}

// 관리자 대시보드 로드 (admin.js에서 구현)
function loadAdminDashboard() {
    document.getElementById('surveyScreen').style.display = 'none';
    document.getElementById('adminDashboard').style.display = 'block';
    
    if (typeof initAdminDashboard === 'function') {
        initAdminDashboard();
    }
}
