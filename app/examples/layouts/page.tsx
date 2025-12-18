import { SiteLayout } from "@/components/layout/site-layout"
import { LayoutGrid } from "@/components/examples/layout-grid"

export default function LayoutsPage() {
  return (
    <SiteLayout>
      <div className="container py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">레이아웃 예제</h1>
          <p className="text-muted-foreground mt-2">
            다양한 그리드 레이아웃과 반응형 디자인 패턴을 확인하세요.
          </p>
        </div>

        <LayoutGrid />
      </div>
    </SiteLayout>
  )
}
