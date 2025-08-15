"use client"

import { useMemo } from "react"
import { usePathname } from "next/navigation"

import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import ModeToggle from "@/components/mode-toggle"
import ThemeSelector from "@/components/theme-selector"

function prettify(segment: string) {
  // "mi-jornada" -> "Mi Jornada"
  return segment
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

export function SiteHeader() {
  const pathname = usePathname()

  const title = useMemo(() => {
    if (!pathname) return "Dashboard"
    if (pathname === "/dashboard" || pathname === "/dashboard/") return "Dashboard"

    const parts = pathname.split("/").filter(Boolean)
    if (parts[0] !== "dashboard") return "OÍDO"

    // Toma el ÚLTIMO segmento después de "dashboard"
    const sub = parts.slice(1).pop()
    return sub ? prettify(sub) : "Dashboard"
  }, [pathname])

  return (
    <header className="group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 flex h-12 shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6 justify-between">
        {/* Izquierda: trigger + título */}
        <div className="flex items-center gap-2">
          <SidebarTrigger className="-ml-1" />
          <Separator
            orientation="vertical"
            className="mx-2 data-[orientation=vertical]:h-4"
          />
          <h1 className="text-base font-medium">{title}</h1>
        </div>

        {/* Derecha: selector de tema + modo */}
        <div className="ml-auto flex items-center gap-2">
          <ThemeSelector />
          <ModeToggle />
        </div>
      </div>
    </header>
  )
}
