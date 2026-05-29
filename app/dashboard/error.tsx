"use client";

import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-xl items-center px-4 py-10">
      <div className="rounded-lg border border-rose-200 bg-white p-6 shadow-sm">
        <h1 className="text-xl font-bold text-slate-950">Khong tai duoc dashboard</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">{error.message}</p>
        <Button className="mt-5" onClick={reset}>
          <RotateCcw className="h-4 w-4" />
          Thu lai
        </Button>
      </div>
    </main>
  );
}
