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
├── api/
│   └── analyze.js              # Vercel Serverless Function (API 키 보호)
├── src/
│   ├── components/
│   │   ├── ResultCard.jsx      # 분석 결과 카드 컴포넌트
│   │   └── ResultCard.css
│   ├── utils/
│   │   ├── urlExtractor.js     # URL 추출 유틸리티
│   │   └── phishAnalyzer.js    # Vercel Function 호출
│   ├── App.jsx                 # 메인 앱 컴포넌트
│   ├── App.css
│   ├── main.jsx                # 진입점
│   └── index.css               # 전역 스타일
├── index.html
├── vite.config.js
├── vercel.json                 # Vercel 배포 설정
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

## 보안

### API 키 보호
이 프로젝트는 **Vercel Serverless Function**을 사용하여 API 키를 보호합니다:
- ✅ API 키는 서버 사이드에서만 사용됩니다
- ✅ 클라이언트 코드에 API 키가 노출되지 않습니다
- ✅ Vercel에 배포 시 `OPENAI_API_KEY` 환경 변수를 설정하세요

### 로컬 개발
로컬에서 개발할 때는 Vercel CLI를 사용하여 Serverless Function을 테스트할 수 있습니다:
```bash
npm install -g vercel
vercel dev
```

또는 Vercel에 배포하여 테스트하세요.

## 라이선스

MIT

