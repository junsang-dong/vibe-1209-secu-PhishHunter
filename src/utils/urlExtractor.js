/**
 * 텍스트에서 URL을 추출하는 유틸리티 함수
 * 정규식을 사용하여 http://, https://, www.로 시작하는 URL을 찾습니다.
 */
export function extractUrls(text) {
  if (!text || typeof text !== 'string') {
    return [];
  }

  // URL 패턴: http://, https://, www.로 시작하는 URL
  const urlPattern = /(https?:\/\/[^\s]+|www\.[^\s]+)/gi;
  const matches = text.match(urlPattern);
  
  if (!matches) {
    return [];
  }

  // 중복 제거 및 정규화
  const uniqueUrls = [...new Set(matches)];
  
  // www.로 시작하는 경우 https://를 추가
  return uniqueUrls.map(url => {
    if (url.startsWith('www.')) {
      return `https://${url}`;
    }
    return url;
  });
}

