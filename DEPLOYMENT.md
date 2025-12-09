# Vercel 배포 가이드

PhishHunter Lite를 Vercel에 배포하는 방법입니다.

## 방법 1: Vercel 웹 대시보드 사용 (권장)

### 1단계: Vercel 계정 생성 및 로그인
1. [Vercel](https://vercel.com)에 접속
2. GitHub 계정으로 로그인

### 2단계: 프로젝트 가져오기
1. Vercel 대시보드에서 **"Add New Project"** 클릭
2. GitHub 리포지토리 목록에서 `vibe-1209-secu-PhishHunter` 선택
3. **"Import"** 클릭

### 3단계: 빌드 설정
Vercel이 자동으로 Vite 프로젝트를 감지하므로 기본 설정을 사용하면 됩니다:
- **Framework Preset**: Vite
- **Build Command**: `npm run build` (자동 감지)
- **Output Directory**: `dist` (자동 감지)
- **Install Command**: `npm install` (자동 감지)

### 4단계: 환경 변수 설정
**중요**: OpenAI API 키를 서버 사이드 환경 변수로 설정해야 합니다.

1. 프로젝트 설정 화면에서 **"Environment Variables"** 섹션으로 이동
2. 다음 환경 변수 추가:
   - **Name**: `OPENAI_API_KEY` (⚠️ `VITE_` 접두사 없이!)
   - **Value**: 실제 OpenAI API 키 입력
   - **Environment**: Production, Preview, Development 모두 선택
3. **"Save"** 클릭

**보안 참고**: API 키는 Vercel Serverless Function에서만 사용되므로 클라이언트에 노출되지 않습니다.

### 5단계: 배포
1. **"Deploy"** 버튼 클릭
2. 배포가 완료되면 자동으로 URL이 생성됩니다 (예: `phishhunter-lite.vercel.app`)

## 방법 2: Vercel CLI 사용

### 1단계: Vercel CLI 설치
```bash
npm install -g vercel
```

### 2단계: 로그인
```bash
vercel login
```

### 3단계: 프로젝트 배포
```bash
vercel
```

첫 배포 시:
- 프로젝트 설정 질문에 답변
- 환경 변수 설정: `vercel env add OPENAI_API_KEY` (⚠️ `VITE_` 접두사 없이!)

### 4단계: 프로덕션 배포
```bash
vercel --prod
```

## 환경 변수 관리

### 환경 변수 추가
```bash
vercel env add OPENAI_API_KEY
```

**중요**: 환경 변수 이름은 `OPENAI_API_KEY`입니다. `VITE_` 접두사를 사용하지 않습니다. 이는 서버 사이드에서만 사용되는 환경 변수이기 때문입니다.

### 환경 변수 확인
```bash
vercel env ls
```

## 배포 후 확인사항

1. ✅ 배포된 URL에서 앱이 정상적으로 로드되는지 확인
2. ✅ OpenAI API 키가 제대로 설정되었는지 확인 (분석 기능 테스트)
3. ✅ 반응형 디자인이 모바일에서도 잘 작동하는지 확인

## 커스텀 도메인 설정 (선택사항)

1. Vercel 대시보드에서 프로젝트 선택
2. **Settings** → **Domains** 이동
3. 원하는 도메인 입력
4. DNS 설정 안내에 따라 도메인 설정

## 트러블슈팅

### 빌드 실패 시
- Vercel 대시보드의 **Deployments** 탭에서 로그 확인
- 로컬에서 `npm run build`가 성공하는지 확인

### API 키 오류 시
- 환경 변수가 올바르게 설정되었는지 확인
- Production, Preview, Development 환경 모두에 설정되어 있는지 확인

## 참고 링크
- [Vercel 공식 문서](https://vercel.com/docs)
- [Vite 배포 가이드](https://vitejs.dev/guide/static-deploy.html#vercel)

