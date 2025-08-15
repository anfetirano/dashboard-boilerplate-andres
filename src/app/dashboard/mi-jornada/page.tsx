import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata = { title: "Mi jornada — OÍDO" }

export default function Page() {
  return (
    <section className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Mi jornada</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Base lista. En el siguiente paso conectamos con Convex.
        </CardContent>
      </Card>
    </section>
  )
}
