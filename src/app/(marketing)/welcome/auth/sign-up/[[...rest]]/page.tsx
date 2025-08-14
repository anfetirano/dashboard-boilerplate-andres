"use client";
import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <SignUp
        routing="path"
        path="/welcome/auth/sign-up"
        signInUrl="/welcome/auth/sign-in"
        /* sin afterSignUpUrl, lo manejan las ENV */
      />
    </div>
  );
}
