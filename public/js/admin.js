// ==========================================
// 관리자 대시보드 시스템
// ==========================================

let adminData = null;
let charts = {};

// 관리자 대시보드 초기화
function initAdminDashboard() {
    console.log('🔧 관리자 대시보드 초기화 시작...');
    
    // 데이터 로드
    loadAdminData();
}

// 관리자 데이터 로드
async function loadAdminData() {
    try {
        // 응답 데이터 로드
        const responsesRes = await fetch('/api/responses');
        const responsesData = await responsesRes.json();
        
        if (responsesData.success) {
            adminData = responsesData.data;
            console.log(`✅ ${adminData.length}개 응답 로드 완료`);
            
            // 대시보드 렌더링
            renderAdminDashboard();
        } else {
            console.error('응답 데이터 로드 실패:', responsesData.message);
            showError('데이터를 불러오는데 실패했습니다.');
        }
    } catch (error) {
        console.error('데이터 로드 오류:', error);
        showError('네트워크 오류가 발생했습니다.');
    }
}

// 관리자 대시보드 렌더링
function renderAdminDashboard() {
    const container = document.getElementById('adminContent');
    
    if (!adminData || adminData.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-inbox" style="font-size: 4rem; color: #cbd5e0; margin-bottom: 1rem;"></i>
                <h2 style="color: #4a5568; margin-bottom: 0.5rem;">아직 응답이 없습니다</h2>
                <p style="color: #718096;">설문조사가 제출되면 여기에 표시됩니다.</p>
                <button onclick="closeAdminDashboard()" style="margin-top: 1.5rem; padding: 0.75rem 1.5rem; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600;">
                    <i class="fas fa-arrow-left"></i> 설문조사로 돌아가기
                </button>
            </div>
        `;
        return;
    }
    
    const html = `
        <div class="admin-header">
            <div class="admin-header-content">
                <div>
                    <h1><i class="fas fa-chart-line"></i> 관리자 대시보드</h1>
                    <p>총 ${adminData.length}개의 응답 • 최종 업데이트: ${new Date().toLocaleString('ko-KR')}</p>
                </div>
                <div class="admin-header-actions">
                    <button class="action-btn ai-btn" onclick="runAIAnalysis()">
                        <i class="fas fa-brain"></i> AI 분석 실행
                    </button>
                    <button class="action-btn" onclick="downloadCSV()">
                        <i class="fas fa-download"></i> CSV 다운로드
                    </button>
                    <button class="action-btn" onclick="refreshData()">
                        <i class="fas fa-sync"></i> 새로고침
                    </button>
                    <button class="action-btn close-btn" onclick="closeAdminDashboard()">
                        <i class="fas fa-times"></i> 닫기
                    </button>
                </div>
            </div>
        </div>

        <!-- 통계 카드 -->
        <div class="stats-grid">
            ${renderStatCards()}
        </div>

        <!-- AI 분석 결과 영역 -->
        <div id="aiAnalysisSection" style="display: none;">
            <div class="analysis-card">
                <h2><i class="fas fa-robot"></i> AI 분석 결과</h2>
                <div id="aiAnalysisResult"></div>
            </div>
        </div>

        <!-- 탭 메뉴 -->
        <div class="tabs">
            <button class="tab-btn active" onclick="switchTab('profile')">
                <i class="fas fa-users"></i> 응답자 프로필
            </button>
            <button class="tab-btn" onclick="switchTab('competency')">
                <i class="fas fa-brain"></i> AI 역량
            </button>
            <button class="tab-btn" onclick="switchTab('education')">
                <i class="fas fa-graduation-cap"></i> 교육 수요
            </button>
            <button class="tab-btn" onclick="switchTab('employment')">
                <i class="fas fa-briefcase"></i> 취업 인식
            </button>
            <button class="tab-btn" onclick="switchTab('data')">
                <i class="fas fa-database"></i> 원본 데이터
            </button>
        </div>

        <!-- 탭 콘텐츠 -->
        <div id="tabContent">
            <div id="profileTab" class="tab-content active">
                ${renderProfileTab()}
            </div>
            <div id="competencyTab" class="tab-content">
                ${renderCompetencyTab()}
            </div>
            <div id="educationTab" class="tab-content">
                ${renderEducationTab()}
            </div>
            <div id="employmentTab" class="tab-content">
                ${renderEmploymentTab()}
            </div>
            <div id="dataTab" class="tab-content">
                ${renderDataTab()}
            </div>
        </div>
    `;
    
    container.innerHTML = html;
    
    // 차트 초기화 (DOM이 렌더링된 후)
    setTimeout(() => {
        initCharts();
    }, 100);
}

// 통계 카드 렌더링
function renderStatCards() {
    const totalResponses = adminData.length;
    const aiUsers = adminData.filter(r => r.ai_usage_frequency !== '거의 안 함').length;
    const avgAIKnowledge = calculateAverage('ai_knowledge_level');
    const avgEducationNeed = calculateAverage('education_necessity');
    
    return `
        <div class="stat-card">
            <div class="stat-icon" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
                <i class="fas fa-users"></i>
            </div>
            <div class="stat-info">
                <div class="stat-label">총 응답 수</div>
                <div class="stat-value">${totalResponses}명</div>
            </div>
        </div>
        
        <div class="stat-card">
            <div class="stat-icon" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">
                <i class="fas fa-robot"></i>
            </div>
            <div class="stat-info">
                <div class="stat-label">AI 사용자</div>
                <div class="stat-value">${aiUsers}명</div>
                <div class="stat-change">${Math.round(aiUsers / totalResponses * 100)}%</div>
            </div>
        </div>
        
        <div class="stat-card">
            <div class="stat-icon" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);">
                <i class="fas fa-chart-line"></i>
            </div>
            <div class="stat-info">
                <div class="stat-label">평균 AI 지식</div>
                <div class="stat-value">${avgAIKnowledge}/5</div>
            </div>
        </div>
        
        <div class="stat-card">
            <div class="stat-icon" style="background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);">
                <i class="fas fa-graduation-cap"></i>
            </div>
            <div class="stat-info">
                <div class="stat-label">교육 필요성</div>
                <div class="stat-value">${avgEducationNeed}/5</div>
            </div>
        </div>
    `;
}

// 프로필 탭
function renderProfileTab() {
    return `
        <div class="chart-grid">
            <div class="chart-card">
                <h3><i class="fas fa-graduation-cap"></i> 학년/졸업 여부</h3>
                <canvas id="academicStatusChart"></canvas>
            </div>
            <div class="chart-card">
                <h3><i class="fas fa-book"></i> 전공 계열</h3>
                <canvas id="majorChart"></canvas>
            </div>
            <div class="chart-card">
                <h3><i class="fas fa-briefcase"></i> 희망 취업 분야</h3>
                <canvas id="desiredFieldChart"></canvas>
            </div>
            <div class="chart-card">
                <h3><i class="fas fa-map-marker-alt"></i> 거주 지역</h3>
                <canvas id="regionChart"></canvas>
            </div>
        </div>
    `;
}

// AI 역량 탭
function renderCompetencyTab() {
    return `
        <div class="chart-grid">
            <div class="chart-card">
                <h3><i class="fas fa-brain"></i> AI 지식 수준 분포</h3>
                <canvas id="aiKnowledgeChart"></canvas>
            </div>
            <div class="chart-card">
                <h3><i class="fas fa-tools"></i> 주 사용 AI 도구</h3>
                <canvas id="aiToolChart"></canvas>
            </div>
            <div class="chart-card">
                <h3><i class="fas fa-clock"></i> AI 사용 빈도</h3>
                <canvas id="aiFrequencyChart"></canvas>
            </div>
            <div class="chart-card">
                <h3><i class="fas fa-star"></i> AI 역량 자가평가</h3>
                <canvas id="selfAssessmentChart"></canvas>
            </div>
        </div>
    `;
}

// 교육 수요 탭
function renderEducationTab() {
    return `
        <div class="chart-grid">
            <div class="chart-card">
                <h3><i class="fas fa-exclamation-circle"></i> 교육 필요성 인식</h3>
                <canvas id="educationNeedChart"></canvas>
            </div>
            <div class="chart-card">
                <h3><i class="fas fa-chalkboard-teacher"></i> 선호 교육 방식</h3>
                <canvas id="educationMethodChart"></canvas>
            </div>
            <div class="chart-card">
                <h3><i class="fas fa-calendar-alt"></i> 적정 교육 기간</h3>
                <canvas id="educationDurationChart"></canvas>
            </div>
            <div class="chart-card">
                <h3><i class="fas fa-dollar-sign"></i> 교육비 지불 의향</h3>
                <canvas id="tuitionChart"></canvas>
            </div>
        </div>
    `;
}

// 취업 인식 탭
function renderEmploymentTab() {
    return `
        <div class="chart-grid">
            <div class="chart-card">
                <h3><i class="fas fa-chart-line"></i> AI 역량의 취업 영향</h3>
                <canvas id="jobImpactChart"></canvas>
            </div>
            <div class="chart-card">
                <h3><i class="fas fa-lightbulb"></i> 직무 AI 활용 가능성</h3>
                <canvas id="jobAIPossibilityChart"></canvas>
            </div>
            <div class="chart-card">
                <h3><i class="fas fa-building"></i> 기업 AI 요구도 체감</h3>
                <canvas id="companyDemandChart"></canvas>
            </div>
            <div class="chart-card">
                <h3><i class="fas fa-money-bill-wave"></i> 연봉 상승 기대치</h3>
                <canvas id="salaryExpectationChart"></canvas>
            </div>
        </div>
    `;
}

// 원본 데이터 탭
function renderDataTab() {
    let tableHTML = `
        <div class="data-table-container">
            <table class="data-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>제출 시간</th>
                        <th>학년</th>
                        <th>전공</th>
                        <th>AI 지식</th>
                        <th>주 사용 도구</th>
                        <th>교육 필요성</th>
                        <th>상세</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    adminData.forEach((response, idx) => {
        tableHTML += `
            <tr>
                <td>${response.response_id || idx + 1}</td>
                <td>${new Date(response.timestamp).toLocaleString('ko-KR')}</td>
                <td>${response.academic_status || '-'}</td>
                <td>${response.major || '-'}</td>
                <td>${response.ai_knowledge_level || '-'}/5</td>
                <td>${response.main_ai_tool || '-'}</td>
                <td>${response.education_necessity || '-'}/5</td>
                <td>
                    <button class="view-btn" onclick="viewResponse(${idx})">
                        <i class="fas fa-eye"></i>
                    </button>
                </td>
            </tr>
        `;
    });
    
    tableHTML += `
                </tbody>
            </table>
        </div>
    `;
    
    return tableHTML;
}

// 탭 전환
function switchTab(tabName) {
    // 탭 버튼 활성화
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.closest('.tab-btn').classList.add('active');
    
    // 탭 콘텐츠 표시
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(tabName + 'Tab').classList.add('active');
}

// 차트 초기화
function initCharts() {
    // 프로필 차트
    createPieChart('academicStatusChart', '학년/졸업 여부', 'academic_status');
    createPieChart('majorChart', '전공 계열', 'major');
    createBarChart('desiredFieldChart', '희망 취업 분야', 'desired_field');
    createBarChart('regionChart', '거주 지역', 'region');
    
    // AI 역량 차트
    createBarChart('aiKnowledgeChart', 'AI 지식 수준', 'ai_knowledge_level');
    createDoughnutChart('aiToolChart', '주 사용 AI 도구', 'main_ai_tool');
    createPieChart('aiFrequencyChart', 'AI 사용 빈도', 'ai_usage_frequency');
    createBarChart('selfAssessmentChart', 'AI 역량 자가평가', 'ai_self_assessment');
    
    // 교육 수요 차트
    createBarChart('educationNeedChart', '교육 필요성', 'education_necessity');
    createPieChart('educationMethodChart', '선호 교육 방식', 'preferred_method');
    createBarChart('educationDurationChart', '적정 교육 기간', 'education_duration');
    createDoughnutChart('tuitionChart', '교육비 지불 의향', 'tuition_willingness');
    
    // 취업 인식 차트
    createBarChart('jobImpactChart', 'AI 역량의 취업 영향', 'ai_impact_on_job');
    createBarChart('jobAIPossibilityChart', '직무 AI 활용 가능성', 'job_ai_possibility');
    createBarChart('companyDemandChart', '기업 AI 요구도 체감', 'company_ai_demand');
    createPieChart('salaryExpectationChart', '연봉 상승 기대치', 'salary_expectation');
}

// Pie 차트 생성
function createPieChart(canvasId, label, field) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    
    const data = countValues(field);
    
    charts[canvasId] = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: Object.keys(data),
            datasets: [{
                data: Object.values(data),
                backgroundColor: [
                    '#667eea', '#764ba2', '#f093fb', '#f5576c',
                    '#4facfe', '#00f2fe', '#43e97b', '#38f9d7',
                    '#fa709a', '#fee140', '#30cfd0', '#330867'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// Bar 차트 생성
function createBarChart(canvasId, label, field) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    
    const data = countValues(field);
    
    charts[canvasId] = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: Object.keys(data),
            datasets: [{
                label: label,
                data: Object.values(data),
                backgroundColor: 'rgba(102, 126, 234, 0.8)',
                borderColor: '#667eea',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

// Doughnut 차트 생성
function createDoughnutChart(canvasId, label, field) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    
    const data = countValues(field);
    
    charts[canvasId] = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: Object.keys(data),
            datasets: [{
                data: Object.values(data),
                backgroundColor: [
                    '#667eea', '#764ba2', '#f093fb', '#f5576c',
                    '#4facfe', '#00f2fe', '#43e97b', '#38f9d7'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// 값 카운트
function countValues(field) {
    const counts = {};
    adminData.forEach(response => {
        const value = response[field] || '미응답';
        counts[value] = (counts[value] || 0) + 1;
    });
    return counts;
}

// 평균 계산
function calculateAverage(field) {
    const values = adminData
        .map(r => Number(r[field]))
        .filter(v => !isNaN(v) && v > 0);
    
    if (values.length === 0) return '0.0';
    return (values.reduce((a, b) => a + b, 0) / values.length).toFixed(1);
}

// AI 분석 실행
async function runAIAnalysis() {
    const resultDiv = document.getElementById('aiAnalysisResult');
    const section = document.getElementById('aiAnalysisSection');
    
    section.style.display = 'block';
    resultDiv.innerHTML = '<div class="loading"><i class="fas fa-spinner fa-spin"></i> Claude AI가 데이터를 분석하고 있습니다...</div>';
    
    try {
        const response = await fetch('/api/analyze', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        const data = await response.json();
        
        if (data.success) {
            displayAIAnalysis(data.analysis);
        } else {
            resultDiv.innerHTML = `<div class="error"><i class="fas fa-exclamation-triangle"></i> ${data.message}</div>`;
        }
    } catch (error) {
        console.error('AI 분석 오류:', error);
        resultDiv.innerHTML = '<div class="error"><i class="fas fa-exclamation-triangle"></i> AI 분석 중 오류가 발생했습니다.</div>';
    }
}

// AI 분석 결과 표시
function displayAIAnalysis(analysis) {
    const resultDiv = document.getElementById('aiAnalysisResult');
    
    let html = '<div class="ai-results">';
    
    // 주요 발견사항
    if (analysis.keyFindings && analysis.keyFindings.length > 0) {
        html += `
            <div class="analysis-section">
                <h3><i class="fas fa-lightbulb"></i> 주요 발견사항</h3>
                <ul class="findings-list">
                    ${analysis.keyFindings.map(f => `<li>${f}</li>`).join('')}
                </ul>
            </div>
        `;
    }
    
    // AI 역량 수준
    if (analysis.competencyLevel) {
        html += `
            <div class="analysis-section">
                <h3><i class="fas fa-chart-line"></i> AI 역량 수준 평가</h3>
                <p>${analysis.competencyLevel}</p>
            </div>
        `;
    }
    
    // 교육 수요
    if (analysis.educationInsights) {
        html += `
            <div class="analysis-section">
                <h3><i class="fas fa-graduation-cap"></i> 교육 수요 인사이트</h3>
                <p>${analysis.educationInsights}</p>
            </div>
        `;
    }
    
    // 취업 시장
    if (analysis.marketTrends) {
        html += `
            <div class="analysis-section">
                <h3><i class="fas fa-briefcase"></i> 취업 시장 트렌드</h3>
                <p>${analysis.marketTrends}</p>
            </div>
        `;
    }
    
    // 정책 제언
    if (analysis.policyRecommendations && analysis.policyRecommendations.length > 0) {
        html += `
            <div class="analysis-section">
                <h3><i class="fas fa-tasks"></i> 정책 제언</h3>
                <ul class="findings-list">
                    ${analysis.policyRecommendations.map(r => `<li>${r}</li>`).join('')}
                </ul>
            </div>
        `;
    }
    
    // 전체 요약
    if (analysis.summary) {
        html += `
            <div class="analysis-section summary">
                <h3><i class="fas fa-file-alt"></i> 전체 요약</h3>
                <p>${analysis.summary}</p>
            </div>
        `;
    }
    
    html += '</div>';
    resultDiv.innerHTML = html;
}

// CSV 다운로드
async function downloadCSV() {
    try {
        const response = await fetch('/api/export/csv');
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `survey_responses_${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
    } catch (error) {
        console.error('CSV 다운로드 오류:', error);
        alert('CSV 다운로드 중 오류가 발생했습니다.');
    }
}

// 데이터 새로고침
function refreshData() {
    loadAdminData();
}

// 관리자 대시보드 닫기
function closeAdminDashboard() {
    document.getElementById('surveyScreen').style.display = 'block';
    document.getElementById('adminDashboard').style.display = 'none';
    
    // 차트 정리
    Object.values(charts).forEach(chart => {
        if (chart) chart.destroy();
    });
    charts = {};
}

// 응답 상세보기
function viewResponse(index) {
    const response = adminData[index];
    let detailHTML = '<div class="response-detail">';
    
    for (const [key, value] of Object.entries(response)) {
        detailHTML += `
            <div class="detail-row">
                <strong>${key}:</strong>
                <span>${value}</span>
            </div>
        `;
    }
    
    detailHTML += '</div>';
    
    // 모달로 표시
    const modal = document.createElement('div');
    modal.className = 'detail-modal';
    modal.innerHTML = `
        <div class="detail-modal-content">
            <div class="detail-modal-header">
                <h2>응답 상세 정보</h2>
                <button onclick="this.closest('.detail-modal').remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            ${detailHTML}
        </div>
    `;
    
    document.body.appendChild(modal);
}

// 에러 표시
function showError(message) {
    const container = document.getElementById('adminContent');
    container.innerHTML = `
        <div class="error-state">
            <i class="fas fa-exclamation-triangle" style="font-size: 4rem; color: #ef4444; margin-bottom: 1rem;"></i>
            <h2 style="color: #4a5568; margin-bottom: 0.5rem;">오류가 발생했습니다</h2>
            <p style="color: #718096;">${message}</p>
            <button onclick="loadAdminData()" style="margin-top: 1.5rem; padding: 0.75rem 1.5rem; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600;">
                <i class="fas fa-redo"></i> 다시 시도
            </button>
        </div>
    `;
}

console.log('✅ admin.js 로드 완료');
