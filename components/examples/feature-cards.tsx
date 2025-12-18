import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Palette, Smartphone, Code } from "lucide-react"

const features = [
  {
    title: "다크모드 지원",
    description: "시스템 설정에 따른 자동 테마 전환과 수동 토글 기능을 제공합니다.",
    icon: Palette,
  },
  {
    title: "완벽한 반응형",
    description: "모바일부터 데스크톱까지 모든 디바이스에서 최적화된 경험을 제공합니다.",
    icon: Smartphone,
  },
  {
    title: "타입 안정성",
    description: "TypeScript로 작성되어 개발 단계에서 오류를 사전에 방지합니다.",
    icon: Code,
  },
]

export function FeatureCards() {
  return (
    <section className="container py-20">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <Card key={feature.title}>
            <CardHeader>
              <feature.icon className="h-10 w-10 mb-2 text-primary" />
              <CardTitle>{feature.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>{feature.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
