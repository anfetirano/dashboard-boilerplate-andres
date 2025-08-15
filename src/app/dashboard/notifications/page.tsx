import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata = { title: "Notifications — OÍDO" }

export default function Page() {
  return (
    <section className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <p className="text-sm text-muted-foreground">
            Aquí gestionaremos tus preferencias de notificación. Próximamente.
          </p>
        </CardContent>
      </Card>
    </section>
  )
}
