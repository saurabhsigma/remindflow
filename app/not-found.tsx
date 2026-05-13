import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function NotFound() {
  return (
    <main className="container flex min-h-screen items-center justify-center py-20">
      <Card className="w-full max-w-xl p-10 text-center">
        <p className="text-sm uppercase tracking-[0.28em] text-muted">404</p>
        <h1 className="mt-4 font-[family-name:var(--font-display)] text-5xl text-white">
          Page not found
        </h1>
        <p className="mt-4 text-slate-300">
          The page you are looking for does not exist or may have moved.
        </p>
        <Button asChild className="mt-8">
          <Link href="/">Return home</Link>
        </Button>
      </Card>
    </main>
  );
}
