"use client"

import { UserProfile } from "@clerk/nextjs"

export default function AccountClient() {
  return (
    <div className="p-2">
      <UserProfile routing="hash" />
    </div>
  )
}
