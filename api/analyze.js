/**
 * Vercel Serverless Function
 * OpenAI API를 서버 사이드에서 호출하여 API 키를 보호합니다.
 */

const SYSTEM_PROMPT = `당신은 한국의 스미싱/피싱 메시지를 전문적으로 분석하는 보안 전문가입니다.
다음과 같은 한국 스미싱 패턴에 특히 주의하세요:
- 택배 배송 관련 메시지 (배송 지연, 재배송 요청 등)
- 결제/금융 관련 메시지 (결제 오류, 계좌 확인 등)
- 포털 로그인 관련 메시지 (네이버, 카카오, 구글 등)
- 공공기관 사칭 메시지 (국세청, 경찰청 등)

분석 결과는 반드시 다음 JSON 형식으로 반환해야 합니다:
{
  "riskScore": 0-100 사이의 숫자,
  "riskLevel": "High" | "Medium" | "Low",
  "reasoning": "위험 판단 근거 (한국어로 상세히 설명)",
  "guidance": "대응 가이드 (한국어로 구체적인 조치 방법 제시)",
  "detectedPatterns": ["탐지된 패턴 목록"]
}

riskScore 기준:
- 70-100: High (즉시 차단 권장)
- 40-69: Medium (주의 필요)
- 0-39: Low (상대적으로 안전)`;

export default async function handler(req, res) {
  // CORS 헤더 설정
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // OPTIONS 요청 처리 (CORS preflight)
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  // POST 요청만 허용
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    // req.body가 이미 파싱되어 있지만, 안전하게 처리
    let body = req.body;
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch (e) {
        res.status(400).json({ error: 'Invalid JSON in request body' });
        return;
      }
    }

    const { text, urls } = body;

    // 입력 검증
    if (!text || typeof text !== 'string') {
      res.status(400).json({ error: '메시지 텍스트가 필요합니다.' });
      return;
    }

    // API 키 확인
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      console.error('OpenAI API 키가 설정되지 않았습니다.');
      res.status(500).json({ error: '서버 설정 오류: API 키가 설정되지 않았습니다.' });
      return;
    }

    // 사용자 프롬프트 생성
    const userPrompt = `다음 메시지를 분석해주세요:

메시지 내용:
${text}

${urls && urls.length > 0 ? `포함된 URL:\n${urls.map((url, idx) => `${idx + 1}. ${url}`).join('\n')}` : 'URL이 포함되어 있지 않습니다.'}

위 메시지가 스미싱/피싱 메시지인지 분석하고, JSON 형식으로 결과를 반환해주세요.`;

    // OpenAI API 호출
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: userPrompt }
        ],
        response_format: { type: 'json_object' },
        temperature: 0.3
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('OpenAI API 오류:', errorData);
      res.status(response.status || 500).json({ 
        error: errorData.error?.message || `API 오류: ${response.status}` 
      });
      return;
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;
    
    if (!content) {
      res.status(500).json({ error: 'API 응답에 내용이 없습니다.' });
      return;
    }

    // JSON 파싱
    let result;
    try {
      result = JSON.parse(content);
    } catch (parseError) {
      console.error('JSON 파싱 오류:', parseError);
      res.status(500).json({ error: '응답 파싱 중 오류가 발생했습니다.' });
      return;
    }
    
    // 결과 검증 및 기본값 설정
    const analysisResult = {
      riskScore: result.riskScore ?? 50,
      riskLevel: result.riskLevel || 'Medium',
      reasoning: result.reasoning || '분석 결과를 가져올 수 없습니다.',
      guidance: result.guidance || '메시지를 신중하게 확인하세요.',
      detectedPatterns: result.detectedPatterns || []
    };

    res.status(200).json(analysisResult);
  } catch (error) {
    console.error('분석 오류:', error);
    res.status(500).json({ 
      error: error.message || '분석 중 오류가 발생했습니다.' 
    });
  }
}

