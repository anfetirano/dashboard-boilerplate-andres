"use client";
import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <SignIn
        routing="path"
        path="/welcome/auth/sign-in"
        signUpUrl="/welcome/auth/sign-up"
        /* sin afterSignInUrl, lo manejan las ENV */
      />
    </div>
  );
}
