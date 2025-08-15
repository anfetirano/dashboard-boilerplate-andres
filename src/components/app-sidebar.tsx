"use client"

import * as React from "react"
import Link from "next/link"
import {
  ArrowUpCircleIcon,
  HelpCircleIcon,
  LayoutDashboardIcon,
  ListIcon,
  SearchIcon,
  SettingsIcon,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupContent,
} from "@/components/ui/sidebar"

const data = {
  navMain: [
    { title: "Dashboard", url: "/dashboard", icon: LayoutDashboardIcon },
    { title: "Mi jornada", url: "/dashboard/mi-jornada", icon: ListIcon },
  ],
  navSecondary: [
    { title: "Settings", url: "/dashboard/settings", icon: SettingsIcon },
    { title: "Get Help", url: "/dashboard/help", icon: HelpCircleIcon },
    { title: "Search", url: "/dashboard/search", icon: SearchIcon },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            {/* IMPORTANTE: usar Link + asChild aquí también */}
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <Link href="/dashboard">
                <ArrowUpCircleIcon className="h-5 w-5" />
                <span className="text-base font-semibold">OÍDO</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        {/* Ocultamos Quick Create e Inbox por ahora */}
        <NavMain items={data.navMain} showQuickCreate={false} />

        {/* Encabezado "Documents" sin items */}
        <SidebarGroup>
          <div className="px-3 text-xs font-medium text-muted-foreground">
            Documents
          </div>
          <SidebarGroupContent />
        </SidebarGroup>

        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>

      <SidebarFooter>
        <NavUser /> {/* usa el usuario real de Clerk */}
      </SidebarFooter>
    </Sidebar>
  )
}
