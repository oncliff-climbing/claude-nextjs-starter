export const siteConfig = {
  name: "Next.js 스타터킷",
  description: "Next.js v16 + TypeScript + TailwindCSS v4 + shadcn/ui 범용 웹 스타터킷",
  mainNav: [
    {
      title: "홈",
      href: "/",
    },
    {
      title: "폼 예제",
      href: "/examples/forms",
    },
    {
      title: "레이아웃 예제",
      href: "/examples/layouts",
    },
  ],
  links: {
    github: "https://github.com",
  },
}

export type SiteConfig = typeof siteConfig
