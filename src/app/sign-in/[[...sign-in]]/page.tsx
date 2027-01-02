import { SignIn } from "@clerk/nextjs";
import Link from "next/link";
import { Suspense } from "react";

export default function SignInPage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-[#1c152b] bg-[url(/images/celeste.png)] bg-cover bg-center px-3 py-10">
      <Link href="/" className="font-bold text-white">Volver a MOBA Dates</Link>
      <Suspense>
        <SignIn />
      </Suspense>
    </main>
  );
}
