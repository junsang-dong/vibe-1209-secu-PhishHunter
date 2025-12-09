/**
 * Vercel Serverless Function을 통해 스미싱/피싱 메시지를 분석하는 함수
 * API 키는 서버 사이드에서만 사용되므로 보안이 강화됩니다.
 */

export async function analyzePhishing(text, urls) {
  // Vercel Function 엔드포인트 호출
  const apiUrl = '/api/analyze';
  
  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text,
        urls: urls || []
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `서버 오류: ${response.status}`);
    }

    const result = await response.json();
    
    // 결과 검증 및 기본값 설정
    return {
      riskScore: result.riskScore ?? 50,
      riskLevel: result.riskLevel || 'Medium',
      reasoning: result.reasoning || '분석 결과를 가져올 수 없습니다.',
      guidance: result.guidance || '메시지를 신중하게 확인하세요.',
      detectedPatterns: result.detectedPatterns || []
    };
  } catch (error) {
    console.error('분석 오류:', error);
    throw error;
  }
}

