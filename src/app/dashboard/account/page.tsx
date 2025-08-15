import type { Metadata } from "next"
import AccountClient from "./account-client"

export const metadata: Metadata = {
  title: "Account — OÍDO",
}

export default function Page() {
  return <AccountClient />
}
