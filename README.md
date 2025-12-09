# PhishHunter Lite

스미싱/피싱 메시지를 AI로 분석하는 웹 애플리케이션입니다.

## 주요 기능

- 📝 **텍스트 입력**: 의심스러운 메시지를 입력
- 🔗 **URL 자동 추출**: 정규식을 사용하여 메시지에서 URL 자동 감지
- 🤖 **AI 분석**: GPT API를 사용하여 위험도 분석
- 🎨 **시각화**: 위험도에 따른 색상 구분 (High/Medium/Low)
- 🇰🇷 **한국 최적화**: 한국 스미싱 패턴(택배·결제·포털 로그인)에 특화

## 기술 스택

- React 18
- Vite 5
- OpenAI GPT API

## 설치 및 실행

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

프로젝트 루트에 `.env` 파일을 생성하고 OpenAI API 키를 설정하세요:

```env
VITE_OPENAI_API_KEY=your_openai_api_key_here
```

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:3000`으로 접속하세요.

### 4. 프로덕션 빌드

```bash
npm run build
```

빌드된 파일은 `dist` 폴더에 생성됩니다.

### 5. 빌드 미리보기

```bash
npm run preview
```

## 프로젝트 구조

```
phishhunter-lite/
├── src/
│   ├── components/
│   │   ├── ResultCard.jsx      # 분석 결과 카드 컴포넌트
│   │   └── ResultCard.css
│   ├── utils/
│   │   ├── urlExtractor.js     # URL 추출 유틸리티
│   │   └── phishAnalyzer.js    # GPT API 호출 및 분석
│   ├── App.jsx                 # 메인 앱 컴포넌트
│   ├── App.css
│   ├── main.jsx                # 진입점
│   └── index.css               # 전역 스타일
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## 사용 방법

1. 의심스러운 메시지를 텍스트 영역에 입력합니다.
2. "분석 시작" 버튼을 클릭합니다.
3. AI가 메시지를 분석하고 위험도, 근거, 대응 가이드를 제공합니다.
4. 결과는 위험도에 따라 색상으로 구분됩니다:
   - 🔴 **High**: 빨간색 (70-100점)
   - 🟠 **Medium**: 주황색 (40-69점)
   - 🟢 **Low**: 초록색 (0-39점)

## 보안 주의사항

- API 키는 절대 공개 저장소에 커밋하지 마세요.
- `.env` 파일은 `.gitignore`에 포함되어 있습니다.
- 프로덕션 환경에서는 서버 사이드에서 API 키를 관리하는 것을 권장합니다.

## 라이선스

MIT

