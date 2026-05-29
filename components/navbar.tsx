import Link from "next/link";
import { headers } from "next/headers";
import { CheckSquare, LogOut } from "lucide-react";
import { logout } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export default async function Navbar() {
  const pathname = (await headers()).get("x-pathname") ?? "";
  if (pathname.startsWith("/dashboard")) {
    return null;
  }

  const user = isSupabaseConfigured()
    ? (await (await createClient()).auth.getUser()).data.user
    : null;

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-bold text-slate-950">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-600 text-white">
            <CheckSquare className="h-5 w-5" />
          </span>
          <span>Task Manager</span>
        </Link>

        <div className="flex items-center gap-2">
          {user ? (
            <>
              <Button asChild variant="ghost" size="sm">
                <Link href="/dashboard">Dashboard</Link>
              </Button>
              <form action={logout}>
                <Button variant="outline" size="sm" type="submit" aria-label="Dang xuat">
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">Dang xuat</span>
                </Button>
              </form>
            </>
          ) : (
            <>
              <Button asChild variant="ghost" size="sm">
                <Link href="/login">Dang nhap</Link>
              </Button>
              <Button asChild size="sm">
                <Link href="/register">Dang ky</Link>
              </Button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
