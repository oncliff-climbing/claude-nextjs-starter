# Next.js 범용 스타터킷

Next.js v16, TypeScript, TailwindCSS v4, shadcn/ui를 활용한 현대적인 웹 애플리케이션 스타터킷입니다.

## ✨ 주요 기능

### 1. 다크모드 지원
- **Light/Dark/System** 3가지 테마 모드
- `next-themes` 기반 SSR 호환
- 페이지 새로고침 시에도 테마 유지
- 부드러운 테마 전환 애니메이션

### 2. 반응형 네비게이션
- **데스크톱**: 상단 고정 네비게이션 바
- **모바일**: Sheet 기반 슬라이드 메뉴
- 스크롤 시 배경 블러 효과
- 완벽한 반응형 디자인

### 3. 재사용 가능한 레이아웃
- 유연한 SiteLayout 컴포넌트
- 2열/3열/4열 그리드 시스템
- Card, Badge, Skeleton 컴포넌트 예제
- 모든 디바이스에 최적화

### 4. 폼 & 유효성 검사
- `react-hook-form` + `Zod` 통합
- 실시간 필드 검증
- 한국어 에러 메시지
- Sonner Toast 알림

## 🚀 시작하기

### 필수 요구사항

- Node.js 20.x 이상
- npm, yarn, pnpm 중 하나

### 개발 서버 실행

```bash
npm run dev
# 또는
yarn dev
# 또는
pnpm dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 결과를 확인하세요.

`app/page.tsx` 파일을 수정하면 페이지가 자동으로 업데이트됩니다.

### 빌드

```bash
npm run build
```

### 프로덕션 실행

```bash
npm run start
```

## 📁 프로젝트 구조

```
claude-nextjs-starters/
├── app/                          # Next.js 앱 디렉토리
│   ├── layout.tsx               # 루트 레이아웃 (ThemeProvider 포함)
│   ├── page.tsx                 # 홈페이지
│   ├── globals.css              # 전역 스타일 (다크모드 변수 포함)
│   └── examples/                # 예제 페이지
│       ├── forms/page.tsx       # 폼 예제
│       └── layouts/page.tsx     # 레이아웃 예제
├── components/
│   ├── ui/                      # shadcn/ui 컴포넌트 (14개)
│   ├── layout/                  # 레이아웃 컴포넌트
│   │   ├── header.tsx          # 헤더 (데스크톱 네비게이션)
│   │   ├── mobile-nav.tsx      # 모바일 메뉴
│   │   ├── footer.tsx          # 푸터
│   │   └── site-layout.tsx     # 사이트 레이아웃 래퍼
│   ├── theme/                   # 테마 시스템
│   │   ├── theme-provider.tsx  # next-themes Provider
│   │   └── theme-toggle.tsx    # 테마 토글 버튼
│   └── examples/                # 예제 컴포넌트
│       ├── hero-section.tsx    # Hero 섹션
│       ├── feature-cards.tsx   # 기능 소개 카드
│       ├── contact-form.tsx    # 연락처 폼
│       └── layout-grid.tsx     # 그리드 레이아웃
├── lib/
│   ├── utils.ts                 # 유틸리티 함수 (cn)
│   └── validations/
│       └── form-schemas.ts      # Zod 검증 스키마
├── config/
│   └── site.ts                  # 사이트 설정 (메타데이터, 네비게이션)
└── types/
    └── index.ts                 # TypeScript 타입 정의
```

## 🛠️ 기술 스택

### 핵심 프레임워크
- **[Next.js 16](https://nextjs.org)** - React 프레임워크
- **[React 19](https://react.dev)** - UI 라이브러리
- **[TypeScript](https://www.typescriptlang.org/)** - 타입 안정성

### 스타일링
- **[TailwindCSS v4](https://tailwindcss.com)** - 유틸리티 CSS 프레임워크
- **[shadcn/ui](https://ui.shadcn.com)** - 재사용 가능한 컴포넌트
- **[Lucide React](https://lucide.dev)** - 아이콘 라이브러리

### 폼 관리
- **[react-hook-form](https://react-hook-form.com)** - 성능 최적화된 폼 관리
- **[Zod](https://zod.dev)** - TypeScript-first 스키마 검증
- **[@hookform/resolvers](https://github.com/react-hook-form/resolvers)** - react-hook-form + Zod 통합

### 기타
- **[next-themes](https://github.com/pacocoursey/next-themes)** - 다크모드 관리
- **[Sonner](https://sonner.emilkowal.ski/)** - Toast 알림

## 📄 사용 가능한 페이지

### 1. 홈페이지 (`/`)
- Hero 섹션 (제목, 설명, CTA 버튼)
- 3개의 기능 소개 카드
- 다크모드 토글 테스트

### 2. 폼 예제 (`/examples/forms`)
- 연락처 폼 (이름, 이메일, 메시지, 구독)
- 실시간 필드 검증
- Zod 스키마 기반 유효성 검사
- Toast 알림 (제출 성공 시)

### 3. 레이아웃 예제 (`/examples/layouts`)
- 2열 그리드 (md:grid-cols-2)
- 3열 그리드 (md:grid-cols-2 lg:grid-cols-3)
- 4열 그리드 (sm:grid-cols-2 lg:grid-cols-4)
- Badge, Skeleton 컴포넌트 활용

## 🎨 테마 시스템

### 지원 테마
- **Light 모드**: 기본 밝은 테마
- **Dark 모드**: 어두운 테마
- **System 모드**: OS 설정 자동 감지

### 테마 전환 방법
헤더 우측의 태양/달 아이콘을 클릭하여 테마를 전환할 수 있습니다.

### CSS 변수
`app/globals.css`에 정의된 CSS 변수를 통해 테마를 완전히 커스터마이징할 수 있습니다.

```css
:root {
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  /* ... 24개의 CSS 변수 */
}

.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
  /* ... 다크모드 변수 */
}
```

## 🧩 shadcn/ui 컴포넌트

이 프로젝트에는 다음 shadcn/ui 컴포넌트가 설치되어 있습니다:

- `button` - 버튼 컴포넌트
- `card` - 카드 레이아웃
- `input` - 입력 필드
- `label` - 레이블
- `textarea` - 텍스트 영역
- `checkbox` - 체크박스
- `form` - 폼 래퍼
- `dropdown-menu` - 드롭다운 메뉴
- `sheet` - 슬라이드 패널
- `avatar` - 아바타
- `badge` - 뱃지
- `skeleton` - 스켈레톤 로더
- `separator` - 구분선
- `sonner` - Toast 알림

### 새 컴포넌트 추가하기

```bash
npx shadcn@latest add [component-name]
```

예시:
```bash
npx shadcn@latest add dialog
npx shadcn@latest add select
```

## 📝 사용 예제

### 1. 새 페이지 만들기

```tsx
// app/my-page/page.tsx
import { SiteLayout } from "@/components/layout/site-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function MyPage() {
  return (
    <SiteLayout>
      <div className="container py-10">
        <h1 className="text-3xl font-bold">내 페이지</h1>
        <Card>
          <CardHeader>
            <CardTitle>카드 제목</CardTitle>
          </CardHeader>
          <CardContent>
            <p>카드 내용</p>
          </CardContent>
        </Card>
      </div>
    </SiteLayout>
  )
}
```

### 2. 폼 추가하기

```tsx
// lib/validations/my-form-schema.ts
import { z } from "zod"

export const myFormSchema = z.object({
  username: z.string().min(3, { message: "사용자명은 최소 3자 이상이어야 합니다." }),
  email: z.string().email({ message: "올바른 이메일을 입력하세요." }),
})

export type MyFormValues = z.infer<typeof myFormSchema>
```

```tsx
// components/my-form.tsx
"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { myFormSchema, type MyFormValues } from "@/lib/validations/my-form-schema"

export function MyForm() {
  const form = useForm<MyFormValues>({
    resolver: zodResolver(myFormSchema),
    defaultValues: {
      username: "",
      email: "",
    },
  })

  function onSubmit(data: MyFormValues) {
    console.log(data)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        {/* 폼 필드들 */}
      </form>
    </Form>
  )
}
```

### 3. 네비게이션 메뉴 추가하기

```tsx
// config/site.ts
export const siteConfig = {
  name: "Next.js 스타터킷",
  description: "...",
  mainNav: [
    {
      title: "홈",
      href: "/",
    },
    {
      title: "내 새 페이지",  // 추가
      href: "/my-page",
    },
    // ...
  ],
}
```

## 🎯 개발 가이드

### 서버 컴포넌트 vs 클라이언트 컴포넌트

#### 서버 컴포넌트 (기본값)
- 페이지 파일들 (`app/*.tsx`)
- 레이아웃 래퍼 (`site-layout`, `footer`)
- 예제 컴포넌트 (`hero-section`, `feature-cards`, `layout-grid`)

#### 클라이언트 컴포넌트 (`"use client"` 필요)
- 상태 관리가 필요한 컴포넌트
- 이벤트 핸들러가 있는 컴포넌트
- `useState`, `useEffect` 등 React Hooks 사용
- 예: `theme-provider`, `theme-toggle`, `header`, `mobile-nav`, `contact-form`

### 경로 별칭

TypeScript 경로 별칭 `@/*`를 사용하여 임포트를 간소화할 수 있습니다.

```tsx
// ❌ 상대 경로
import { Button } from "../../../components/ui/button"

// ✅ 절대 경로 (권장)
import { Button } from "@/components/ui/button"
```

### 스타일링 유틸리티

`lib/utils.ts`의 `cn()` 함수를 사용하여 className을 병합할 수 있습니다.

```tsx
import { cn } from "@/lib/utils"

<div className={cn(
  "base-class",
  condition && "conditional-class",
  "another-class"
)} />
```

## 🚢 배포하기

### Vercel에 배포 (권장)

Next.js를 만든 Vercel에 배포하는 것이 가장 쉽습니다.

1. [Vercel](https://vercel.com/new)에 접속
2. GitHub 레포지토리 연결
3. 자동으로 빌드 및 배포

자세한 내용은 [Next.js 배포 문서](https://nextjs.org/docs/app/building-your-application/deploying)를 참조하세요.

### 다른 플랫폼에 배포

- **Netlify**: [가이드](https://docs.netlify.com/frameworks/next-js/overview/)
- **AWS Amplify**: [가이드](https://docs.amplify.aws/nextjs)
- **Docker**: `Dockerfile`을 사용한 컨테이너화

## 📚 더 알아보기

### Next.js 학습 리소스

- [Next.js 공식 문서](https://nextjs.org/docs) - Next.js 기능 및 API 학습
- [Next.js 튜토리얼](https://nextjs.org/learn) - 인터랙티브 Next.js 튜토리얼
- [Next.js GitHub](https://github.com/vercel/next.js) - 피드백 및 기여 환영

### 관련 문서

- [TailwindCSS 문서](https://tailwindcss.com/docs)
- [shadcn/ui 문서](https://ui.shadcn.com)
- [react-hook-form 문서](https://react-hook-form.com)
- [Zod 문서](https://zod.dev)
- [next-themes 문서](https://github.com/pacocoursey/next-themes)

## 🤝 기여하기

이슈 제보, 기능 제안, 풀 리퀘스트는 언제든 환영합니다!

## 📄 라이센스

이 프로젝트는 MIT 라이센스 하에 있습니다.

## ⭐ 만든 사람

Claude Code와 함께 제작된 Next.js 범용 스타터킷입니다.
# claude-nextjs-starter
