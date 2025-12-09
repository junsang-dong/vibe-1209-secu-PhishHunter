# Vercel 배포 트러블슈팅 가이드

## 일반적인 오류 및 해결 방법

### 1. "API 키가 설정되지 않았습니다" 오류

**증상**: 분석 시 "서버 설정 오류: API 키가 설정되지 않았습니다." 메시지 표시

**해결 방법**:
1. Vercel 대시보드 → 프로젝트 → Settings → Environment Variables
2. 환경 변수 이름이 정확히 `OPENAI_API_KEY`인지 확인 (대소문자 구분)
3. Production, Preview, Development 환경 모두에 설정되어 있는지 확인
4. 환경 변수 저장 후 재배포

### 2. "Method not allowed" 오류

**증상**: API 호출 시 405 오류

**원인**: GET 요청을 보내고 있거나, 엔드포인트 경로가 잘못됨

**해결 방법**:
- 클라이언트에서 POST 요청을 보내는지 확인
- API 엔드포인트가 `/api/analyze`인지 확인

### 3. CORS 오류

**증상**: 브라우저 콘솔에 CORS 관련 오류 메시지

**해결 방법**:
- Serverless Function의 CORS 헤더가 올바르게 설정되어 있는지 확인
- 이미 코드에 포함되어 있으므로, 재배포 후 확인

### 4. 빌드 실패

**증상**: Vercel 배포 시 빌드 단계에서 실패

**해결 방법**:
1. 로컬에서 `npm run build`가 성공하는지 확인
2. `package.json`의 의존성이 올바른지 확인
3. Node.js 버전 확인 (Vercel은 자동으로 감지하지만, 필요시 명시)

### 5. "응답 파싱 중 오류" 또는 "API 응답에 내용이 없습니다"

**증상**: OpenAI API 호출은 성공하지만 결과 파싱 실패

**원인**: OpenAI API 응답 형식이 예상과 다름

**해결 방법**:
- Vercel Function 로그 확인 (Vercel 대시보드 → 프로젝트 → Functions → Logs)
- OpenAI API 키가 유효한지 확인
- API 사용량/할당량 확인

### 6. 로컬 개발 환경에서 API 호출 실패

**증상**: 로컬에서 `npm run dev` 실행 시 API 호출 실패

**해결 방법**:
```bash
# Vercel CLI 설치
npm install -g vercel

# 로컬에서 Vercel 환경 시뮬레이션
vercel dev
```

또는 개발 환경에서 직접 OpenAI API를 호출하도록 임시 설정 (보안 주의)

## 로그 확인 방법

### Vercel 대시보드
1. 프로젝트 선택
2. **Deployments** 탭 → 최신 배포 클릭
3. **Functions** 탭에서 `api/analyze` 함수 선택
4. **Logs** 탭에서 실시간 로그 확인

### 로컬에서 확인
```bash
vercel dev
# 터미널에 로그가 표시됩니다
```

## 환경 변수 확인

### Vercel CLI로 확인
```bash
vercel env ls
```

### 환경 변수 추가/수정
```bash
vercel env add OPENAI_API_KEY
```

## 일반적인 체크리스트

배포 전 확인:
- [ ] `npm run build` 로컬에서 성공
- [ ] `OPENAI_API_KEY` 환경 변수 설정됨
- [ ] `api/analyze.js` 파일이 존재함
- [ ] `vercel.json` 설정이 올바름

배포 후 확인:
- [ ] 배포가 성공적으로 완료됨
- [ ] 웹사이트가 정상적으로 로드됨
- [ ] API 엔드포인트가 응답함 (`/api/analyze`)
- [ ] 분석 기능이 정상 작동함

## 추가 도움말

- [Vercel 공식 문서](https://vercel.com/docs)
- [Vercel Serverless Functions](https://vercel.com/docs/functions)
- [Vite 배포 가이드](https://vitejs.dev/guide/static-deploy.html)

