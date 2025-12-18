import { SiteLayout } from "@/components/layout/site-layout"
import { ContactForm } from "@/components/examples/contact-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function FormsPage() {
  return (
    <SiteLayout>
      <div className="container py-10">
        <div className="mx-auto max-w-2xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">폼 예제</h1>
            <p className="text-muted-foreground mt-2">
              react-hook-form과 Zod를 활용한 폼 검증 예제입니다.
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>연락처 폼</CardTitle>
              <CardDescription>
                아래 폼을 작성하여 메시지를 보내주세요.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ContactForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </SiteLayout>
  )
}
