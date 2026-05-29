import Link from "next/link";
import { LogIn } from "lucide-react";
import { login } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function LoginPage({
  searchParams,
}: {
  searchParams?: { message?: string };
}) {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-md items-center px-4 py-10">
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <LogIn className="h-5 w-5 text-teal-600" />
            Dang nhap
          </CardTitle>
          <CardDescription>Vao dashboard de quan ly cong viec cua ban.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={login} className="space-y-4">
            <Input name="email" type="email" placeholder="Email" required />
            <Input name="password" type="password" placeholder="Mat khau" minLength={6} required />
            {searchParams?.message ? (
              <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{searchParams.message}</p>
            ) : null}
            <Button type="submit" className="w-full">Dang nhap</Button>
          </form>
          <p className="mt-5 text-center text-sm text-slate-600">
            Chua co tai khoan?{" "}
            <Link className="font-semibold text-teal-700 hover:underline" href="/register">
              Dang ky
            </Link>
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
