// src/app/(public)/welcome/auth/sign-up/[[...rest]]/page.tsx
"use client";

import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <SignUp routing="path" path="/welcome/auth/sign-up" />
    </div>
  );
}
