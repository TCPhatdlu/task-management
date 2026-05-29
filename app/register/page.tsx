import Link from "next/link";
import { UserPlus } from "lucide-react";
import { register } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function RegisterPage({
  searchParams,
}: {
  searchParams?: { message?: string };
}) {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-md items-center px-4 py-10">
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UserPlus className="h-5 w-5 text-teal-600" />
            Tao tai khoan
          </CardTitle>
          <CardDescription>Dang ky bang email de bat dau dung Task Management System.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={register} className="space-y-4">
            <Input name="full_name" placeholder="Ho ten" required />
            <Input name="email" type="email" placeholder="Email" required />
            <Input name="password" type="password" placeholder="Mat khau toi thieu 6 ky tu" minLength={6} required />
            {searchParams?.message ? (
              <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{searchParams.message}</p>
            ) : null}
            <Button type="submit" className="w-full">Dang ky</Button>
          </form>
          <p className="mt-5 text-center text-sm text-slate-600">
            Da co tai khoan?{" "}
            <Link className="font-semibold text-teal-700 hover:underline" href="/login">
              Dang nhap
            </Link>
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
