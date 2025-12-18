import Link from "next/link"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="container grid place-items-center gap-6 py-20 md:py-32">
      <div className="mx-auto flex max-w-[980px] flex-col items-center gap-4 text-center">
        <h1 className="text-3xl font-bold leading-tight tracking-tighter md:text-5xl lg:text-6xl lg:leading-[1.1]">
          Next.js 범용 스타터킷
        </h1>
        <p className="max-w-[750px] text-lg text-muted-foreground sm:text-xl">
          Next.js v16, TypeScript, TailwindCSS v4, shadcn/ui를 활용한
          현대적인 웹 애플리케이션 개발을 시작하세요.
        </p>
        <div className="flex gap-4">
          <Button asChild size="lg">
            <Link href="/examples/forms">예제 보기</Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link href="https://github.com" target="_blank" rel="noopener noreferrer">
              GitHub
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
