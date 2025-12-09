import { useState } from 'react';
import { extractUrls } from './utils/urlExtractor';
import { analyzePhishing } from './utils/phishAnalyzer';
import ResultCard from './components/ResultCard';
import './App.css';

function App() {
  const [inputText, setInputText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [extractedUrls, setExtractedUrls] = useState([]);

  const handleAnalyze = async () => {
    if (!inputText.trim()) {
      setError('메시지를 입력해주세요.');
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    setResult(null);

    try {
      // URL 추출
      const urls = extractUrls(inputText);
      setExtractedUrls(urls);

      // AI 분석
      const analysisResult = await analyzePhishing(inputText, urls);
      setResult(analysisResult);
    } catch (err) {
      setError(err.message || '분석 중 오류가 발생했습니다.');
      console.error('분석 오류:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setInputText('');
    setResult(null);
    setError(null);
    setExtractedUrls([]);
  };

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>🛡️ PhishHunter Lite</h1>
          <p className="subtitle">스미싱/피싱 메시지 AI 분석 도구</p>
        </header>

        <div className="input-section">
          <label htmlFor="message-input">의심스러운 메시지 입력</label>
          <textarea
            id="message-input"
            className="message-input"
            placeholder="예: [택배] 배송이 지연되어 재배송을 위해 아래 링크를 클릭해주세요. https://suspicious-link.com/..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            rows={6}
          />
          
          <div className="button-group">
            <button 
              className="analyze-button" 
              onClick={handleAnalyze}
              disabled={isAnalyzing}
            >
              {isAnalyzing ? '분석 중...' : '분석 시작'}
            </button>
            {result && (
              <button 
                className="reset-button" 
                onClick={handleReset}
              >
                초기화
              </button>
            )}
          </div>
        </div>

        {error && (
          <div className="error-message">
            ⚠️ {error}
          </div>
        )}

        {result && (
          <ResultCard result={result} urls={extractedUrls} />
        )}

        <footer className="footer">
          <p className="footer-warning">⚠️ 이 도구는 참고용이며, 최종 판단은 사용자의 책임입니다.</p>
          <div className="footer-info">
            <div className="footer-section">
              <h4>기술 스택</h4>
              <div className="tech-stack">
                <span>React</span>
                <span>Vite</span>
                <span>OpenAI GPT API</span>
              </div>
            </div>
            <div className="footer-section">
              <h4>개발자</h4>
              <p>누리</p>
              <a href="mailto:naebon@naver.com">naebon@naver.com</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;

