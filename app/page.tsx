import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export default async function Home() {
  const user = isSupabaseConfigured()
    ? (await (await createClient()).auth.getUser()).data.user
    : null;

  return (
    <main className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-5xl flex-col justify-center px-4 py-10 sm:px-6 lg:px-8">
      <section className="max-w-2xl space-y-7">
        <div className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-sm font-medium text-slate-700 shadow-sm">
          Task Management System
        </div>
        <div className="space-y-4">
          <h1 className="text-4xl font-bold leading-tight text-slate-950 sm:text-5xl">
            Quan ly cong viec gon, nhanh, de deploy.
          </h1>
          <p className="text-base leading-7 text-slate-600 sm:text-lg">
            Dang nhap de vao dashboard va quan ly task cua ban.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href={user ? "/dashboard" : "/register"}>
              {user ? "Mo dashboard" : "Bat dau"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/login">Dang nhap</Link>
          </Button>
        </div>
        {!isSupabaseConfigured() ? (
          <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
            Chua cau hinh Supabase. Copy `.env.example` thanh `.env.local`, dien URL va anon key,
            sau do chay lai dev server.
          </div>
        ) : null}
      </section>
    </main>
  );
}
