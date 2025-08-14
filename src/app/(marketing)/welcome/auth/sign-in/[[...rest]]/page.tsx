// src/app/(marketing)/welcome/auth/sign-in/[[...rest]]/page.tsx
"use client";
import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <SignIn
        routing="path"
        path="/welcome/auth/sign-in"
        signUpUrl="/welcome/auth/sign-up"
        // Redirecciones ya las controlas por ENV: NEXT_PUBLIC_CLERK_*_FORCE_REDIRECT_URL
      />
    </div>
  );
}
