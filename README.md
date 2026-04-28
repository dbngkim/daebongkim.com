# daebongkim.com

Personal portfolio + blog + print shop — built with Next.js 14 + Tailwind CSS.

## 로컬에서 실행하기

```bash
# 1. 패키지 설치
npm install

# 2. 개발 서버 시작
npm run dev
```

브라우저에서 http://localhost:3000 열기

## 배포

Vercel에 연결 후 자동 배포됩니다.

## 구조

- `app/` — 페이지들 (Next.js App Router)
- `components/` — 재사용 컴포넌트
- `lib/data.ts` — 작업·블로그·프린트 데이터
- `public/images/` — 사진 파일 (직접 업로드)

## 사진 추가하기

`public/images/work/` 폴더에 사진을 넣고,
`lib/data.ts`의 `images` 배열에 경로를 추가하세요.
