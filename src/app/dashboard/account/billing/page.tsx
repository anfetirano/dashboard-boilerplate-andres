import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export const metadata = { title: "Billing — OÍDO" }

export default function Page() {
  return (
    <section className="grid gap-6">
      <Card>
        <CardHeader><CardTitle>Billing</CardTitle></CardHeader>
        <CardContent className="grid gap-3 text-sm text-muted-foreground">
          <p>Pronto conectaremos con el portal de pagos (Stripe u otro).</p>
          <div>
            <Button asChild>
              <a href="/api/billing/portal">Abrir portal de facturación</a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
