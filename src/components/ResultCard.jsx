import './ResultCard.css';

/**
 * 분석 결과를 표시하는 카드 컴포넌트
 * 위험도에 따라 색상을 구분합니다 (High/Medium/Low)
 */
export default function ResultCard({ result, urls }) {
  if (!result) {
    return null;
  }

  const getRiskColor = (level) => {
    switch (level) {
      case 'High':
        return '#ef4444'; // 빨간색
      case 'Medium':
        return '#f59e0b'; // 주황색
      case 'Low':
        return '#10b981'; // 초록색
      default:
        return '#6b7280'; // 회색
    }
  };

  const getRiskBgColor = (level) => {
    switch (level) {
      case 'High':
        return '#fee2e2'; // 연한 빨간색
      case 'Medium':
        return '#fef3c7'; // 연한 주황색
      case 'Low':
        return '#d1fae5'; // 연한 초록색
      default:
        return '#f3f4f6'; // 연한 회색
    }
  };

  const riskColor = getRiskColor(result.riskLevel);
  const riskBgColor = getRiskBgColor(result.riskLevel);

  return (
    <div className="result-card" style={{ borderColor: riskColor, backgroundColor: riskBgColor }}>
      <div className="result-header">
        <h2>분석 결과</h2>
        <div 
          className="risk-badge" 
          style={{ backgroundColor: riskColor }}
        >
          {result.riskLevel} ({result.riskScore}/100)
        </div>
      </div>

      {urls.length > 0 && (
        <div className="urls-section">
          <h3>감지된 URL</h3>
          <ul>
            {urls.map((url, idx) => (
              <li key={idx}>
                <a href={url} target="_blank" rel="noopener noreferrer">
                  {url}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="reasoning-section">
        <h3>위험 판단 근거</h3>
        <p>{result.reasoning}</p>
      </div>

      {result.detectedPatterns && result.detectedPatterns.length > 0 && (
        <div className="patterns-section">
          <h3>탐지된 패턴</h3>
          <ul>
            {result.detectedPatterns.map((pattern, idx) => (
              <li key={idx}>{pattern}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="guidance-section">
        <h3>대응 가이드</h3>
        <p>{result.guidance}</p>
      </div>
    </div>
  );
}

