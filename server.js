const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();

// 포트 설정 (Railway는 PORT 환경변수 제공)
const PORT = process.env.PORT || 3000;

// JSON 파싱 미들웨어
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 정적 파일 서빙
app.use(express.static('public'));

// 데이터 저장 경로
const DATA_DIR = path.join(__dirname, 'data');
const RESPONSES_FILE = path.join(DATA_DIR, 'responses.json');

// 데이터 디렉토리 생성
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
}

// 응답 데이터 파일 초기화
if (!fs.existsSync(RESPONSES_FILE)) {
    fs.writeFileSync(RESPONSES_FILE, JSON.stringify([], null, 2));
}

// 응답 데이터 읽기
function getResponses() {
    try {
        const data = fs.readFileSync(RESPONSES_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading responses:', error);
        return [];
    }
}

// 응답 데이터 저장
function saveResponses(responses) {
    try {
        fs.writeFileSync(RESPONSES_FILE, JSON.stringify(responses, null, 2));
        return true;
    } catch (error) {
        console.error('Error saving responses:', error);
        return false;
    }
}

// API 엔드포인트: 모든 응답 조회
app.get('/api/responses', (req, res) => {
    const responses = getResponses();
    res.json({
        success: true,
        count: responses.length,
        data: responses
    });
});

// API 엔드포인트: 응답 제출
app.post('/api/submit', (req, res) => {
    try {
        const responses = getResponses();
        const newResponse = {
            response_id: responses.length + 1,
            timestamp: new Date().toISOString(),
            ...req.body
        };
        
        responses.push(newResponse);
        
        if (saveResponses(responses)) {
            res.json({
                success: true,
                message: '응답이 성공적으로 제출되었습니다.',
                response_id: newResponse.response_id
            });
        } else {
            throw new Error('Failed to save response');
        }
    } catch (error) {
        console.error('Submit error:', error);
        res.status(500).json({
            success: false,
            message: '응답 저장 중 오류가 발생했습니다.'
        });
    }
});

// API 엔드포인트: 통계 조회
app.get('/api/statistics', (req, res) => {
    try {
        const responses = getResponses();
        
        if (responses.length === 0) {
            return res.json({
                success: true,
                count: 0,
                statistics: {}
            });
        }

        // 기본 통계 계산
        const stats = {
            totalResponses: responses.length,
            latestResponse: responses[responses.length - 1].timestamp,
            aiUsers: responses.filter(r => r.ai_usage_frequency !== '거의 안 함').length,
            avgEducationNeed: calculateAverage(responses, 'education_necessity'),
            avgJobImpact: calculateAverage(responses, 'ai_impact_on_job'),
            avgAIKnowledge: calculateAverage(responses, 'ai_knowledge_level')
        };

        res.json({
            success: true,
            count: responses.length,
            statistics: stats
        });
    } catch (error) {
        console.error('Statistics error:', error);
        res.status(500).json({
            success: false,
            message: '통계 계산 중 오류가 발생했습니다.'
        });
    }
});

// 평균 계산 헬퍼 함수
function calculateAverage(responses, field) {
    const values = responses
        .map(r => Number(r[field]))
        .filter(v => !isNaN(v) && v > 0);
    
    if (values.length === 0) return 0;
    return (values.reduce((sum, v) => sum + v, 0) / values.length).toFixed(2);
}

// API 엔드포인트: 관리자 인증
app.post('/api/admin/login', (req, res) => {
    const { password } = req.body;
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '12345';
    
    if (password === ADMIN_PASSWORD) {
        res.json({
            success: true,
            message: '인증 성공',
            token: 'admin_authenticated' // 실제 프로덕션에서는 JWT 사용
        });
    } else {
        res.status(401).json({
            success: false,
            message: '비밀번호가 올바르지 않습니다.'
        });
    }
});

// API 엔드포인트: 데이터 내보내기 (CSV)
app.get('/api/export/csv', (req, res) => {
    try {
        const responses = getResponses();
        
        if (responses.length === 0) {
            return res.status(404).json({
                success: false,
                message: '내보낼 데이터가 없습니다.'
            });
        }

        // CSV 생성
        const headers = Object.keys(responses[0]);
        const csvRows = [
            headers.join(','),
            ...responses.map(row => 
                headers.map(h => `"${(row[h] || '').toString().replace(/"/g, '""')}"`).join(',')
            )
        ];
        const csv = '\ufeff' + csvRows.join('\n');

        res.setHeader('Content-Type', 'text/csv; charset=utf-8');
        res.setHeader('Content-Disposition', `attachment; filename=survey_responses_${new Date().toISOString().split('T')[0]}.csv`);
        res.send(csv);
    } catch (error) {
        console.error('CSV export error:', error);
        res.status(500).json({
            success: false,
            message: 'CSV 내보내기 중 오류가 발생했습니다.'
        });
    }
});

// 루트 경로
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 헬스 체크 (Railway 모니터링용)
app.get('/health', (req, res) => {
    res.json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// 404 처리
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'API 엔드포인트를 찾을 수 없습니다.'
    });
});

// 서버 시작
app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
    console.log(`📊 Survey app: http://localhost:${PORT}`);
    console.log(`💾 Data directory: ${DATA_DIR}`);
});

module.exports = app;

// ==============================================
// AI 분석 기능 추가
// ==============================================

// AI 분석 엔드포인트
app.post('/api/analyze', async (req, res) => {
    try {
        const responses = getResponses();
        
        if (responses.length === 0) {
            return res.json({
                success: false,
                message: '분석할 데이터가 없습니다.'
            });
        }

        // Claude API 호출
        const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;
        
        if (!ANTHROPIC_API_KEY) {
            return res.json({
                success: false,
                message: 'ANTHROPIC_API_KEY 환경 변수가 설정되지 않았습니다.'
            });
        }

        const analysis = await analyzeWithClaude(responses, ANTHROPIC_API_KEY);
        
        res.json({
            success: true,
            analysis: analysis,
            responseCount: responses.length,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        console.error('AI 분석 오류:', error);
        res.status(500).json({
            success: false,
            message: 'AI 분석 중 오류가 발생했습니다: ' + error.message
        });
    }
});

// Claude API 호출 함수
async function analyzeWithClaude(responses, apiKey) {
    // 기본 통계 계산
    const stats = calculateBasicStats(responses);
    
    const prompt = `다음은 취준생 AI 역량 설문조사 응답 데이터입니다.
총 ${responses.length}명의 응답을 분석하여 구조화된 인사이트를 제공해주세요.

**기본 통계:**
${JSON.stringify(stats, null, 2)}

**샘플 응답 데이터 (최근 10개):**
${JSON.stringify(responses.slice(-10), null, 2)}

**분석 요청사항:**
다음 형식의 JSON으로 응답해주세요:

{
  "keyFindings": ["발견사항1", "발견사항2", "발견사항3"],
  "competencyLevel": "AI 역량 수준 종합 평가 (200자 이내)",
  "educationInsights": "교육 수요 인사이트 (200자 이내)",
  "marketTrends": "취업 시장 트렌드 (200자 이내)",
  "policyRecommendations": ["정책제언1", "정책제언2", "정책제언3"],
  "riskFactors": ["위험요인1", "위험요인2"],
  "opportunities": ["기회요인1", "기회요인2"],
  "summary": "전체 요약 (300자 이내)"
}

중요: 반드시 위 JSON 형식으로만 응답하고, 추가 설명은 하지 마세요.`;

    const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': apiKey,
            'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
            model: 'claude-sonnet-4-20250514',
            max_tokens: 4000,
            messages: [{
                role: 'user',
                content: prompt
            }]
        })
    });

    if (!response.ok) {
        throw new Error(`Claude API 오류: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    const aiResponse = data.content[0].text;
    
    // JSON 파싱 시도
    try {
        // JSON 코드 블록 제거
        const cleanedResponse = aiResponse.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
        return JSON.parse(cleanedResponse);
    } catch (parseError) {
        console.error('JSON 파싱 오류:', parseError);
        // 파싱 실패 시 기본 구조 반환
        return {
            keyFindings: ["AI 분석 결과를 파싱하는 중 오류가 발생했습니다."],
            competencyLevel: aiResponse.substring(0, 200),
            educationInsights: "원본 응답을 확인해주세요.",
            marketTrends: "",
            policyRecommendations: [],
            riskFactors: [],
            opportunities: [],
            summary: aiResponse.substring(0, 300),
            rawResponse: aiResponse
        };
    }
}

// 기본 통계 계산 함수
function calculateBasicStats(responses) {
    const stats = {
        totalResponses: responses.length,
        demographics: {},
        aiUsage: {},
        education: {},
        employment: {}
    };
    
    // 학년/졸업 여부
    stats.demographics.academicStatus = countBy(responses, 'academic_status');
    
    // 전공 계열
    stats.demographics.major = countBy(responses, 'major');
    
    // AI 지식 수준 평균
    const aiKnowledgeLevels = responses
        .map(r => Number(r.ai_knowledge_level))
        .filter(v => !isNaN(v) && v > 0);
    stats.aiUsage.avgKnowledgeLevel = 
        aiKnowledgeLevels.length > 0 
            ? (aiKnowledgeLevels.reduce((a, b) => a + b, 0) / aiKnowledgeLevels.length).toFixed(2)
            : 0;
    
    // AI 사용 빈도
    stats.aiUsage.frequency = countBy(responses, 'ai_usage_frequency');
    
    // 교육 필요성 평균
    const educationNeeds = responses
        .map(r => Number(r.education_necessity))
        .filter(v => !isNaN(v) && v > 0);
    stats.education.avgNecessity = 
        educationNeeds.length > 0
            ? (educationNeeds.reduce((a, b) => a + b, 0) / educationNeeds.length).toFixed(2)
            : 0;
    
    // 취업 영향도 평균
    const jobImpacts = responses
        .map(r => Number(r.ai_impact_on_job))
        .filter(v => !isNaN(v) && v > 0);
    stats.employment.avgImpact = 
        jobImpacts.length > 0
            ? (jobImpacts.reduce((a, b) => a + b, 0) / jobImpacts.length).toFixed(2)
            : 0;
    
    return stats;
}

// 배열에서 특정 필드로 카운트
function countBy(array, field) {
    return array.reduce((acc, item) => {
        const key = item[field] || '미응답';
        acc[key] = (acc[key] || 0) + 1;
        return acc;
    }, {});
}

// 최신 분석 결과 조회
app.get('/api/analysis/latest', (req, res) => {
    const analysisPath = path.join(DATA_DIR, 'latest_analysis.json');
    
    if (fs.existsSync(analysisPath)) {
        const data = fs.readFileSync(analysisPath, 'utf8');
        res.json({
            success: true,
            data: JSON.parse(data)
        });
    } else {
        res.json({
            success: false,
            message: '저장된 분석 결과가 없습니다.'
        });
    }
});

console.log('🤖 AI 분석 기능 활성화됨');
