import { SiteLayout } from "@/components/layout/site-layout"
import { HeroSection } from "@/components/examples/hero-section"
import { FeatureCards } from "@/components/examples/feature-cards"

export default function Home() {
  return (
    <SiteLayout>
      <HeroSection />
      <FeatureCards />
    </SiteLayout>
  )
}
