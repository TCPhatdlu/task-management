import Link from "next/link";
import { redirect } from "next/navigation";
import {
  BarChart3,
  CheckCircle2,
  ClipboardList,
  FilePlus2,
  LayoutDashboard,
  ListTodo,
  LogOut,
  Search,
  Timer,
  UserRound,
} from "lucide-react";
import { logout } from "@/app/actions/auth";
import TaskCard from "@/components/task-card";
import TaskForm from "@/components/task-form";
import TaskRealtime from "@/components/task-realtime";
import { Button } from "@/components/ui/button";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";
import type { Task } from "@/lib/utils";

const statusTitles = {
  todo: "Todo",
  doing: "In Progress",
  done: "Done",
};

export default async function DashboardPage() {
  if (!isSupabaseConfigured()) {
    redirect("/login?message=Can cau hinh Supabase trong .env.local truoc.");
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: tasks, error } = await supabase
    .from("tasks")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  const taskList = (tasks ?? []) as Task[];
  const todoCount = taskList.filter((task) => task.status === "todo").length;
  const doingCount = taskList.filter((task) => task.status === "doing").length;
  const doneCount = taskList.filter((task) => task.status === "done").length;
  const displayName = user.user_metadata?.full_name || user.email?.split("@")[0] || "User";

  return (
    <main className="min-h-screen bg-[#f7f8fc]">
      <TaskRealtime userId={user.id} />
      <div className="grid min-h-screen lg:grid-cols-[15.5rem_1fr]">
        <aside className="hidden bg-slate-950 px-4 py-5 text-white lg:block">
          <Link href="/" className="mb-8 flex items-center gap-2 text-sm font-bold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-slate-950">
              <ClipboardList className="h-4 w-4" />
            </span>
            Task Management
          </Link>

          <nav className="space-y-1 text-sm">
            <Link className="flex items-center gap-3 rounded-lg bg-white/10 px-3 py-2.5 font-semibold" href="/dashboard">
              <LayoutDashboard className="h-4 w-4" />
              Dashboard
            </Link>
            <a className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-300 hover:bg-white/10" href="#tasks">
              <ListTodo className="h-4 w-4" />
              My Tasks
            </a>
            <a className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-300 hover:bg-white/10" href="#create">
              <FilePlus2 className="h-4 w-4" />
              Create Task
            </a>
            <a className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-300 hover:bg-white/10" href="#profile">
              <UserRound className="h-4 w-4" />
              Profile
            </a>
            <form action={logout}>
              <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-slate-300 hover:bg-white/10">
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </form>
          </nav>
        </aside>

        <section className="min-w-0">
          <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
            <div className="relative w-full max-w-sm">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-3 text-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                placeholder="Search tasks..."
              />
            </div>
            <div className="ml-4 flex shrink-0 items-center gap-3 text-sm">
              <div className="hidden text-right sm:block">
                <p className="font-semibold text-slate-900">Hello, {displayName}</p>
                <p className="text-xs text-slate-500">Online</p>
              </div>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                {displayName.slice(0, 1).toUpperCase()}
              </span>
            </div>
          </header>

          <div className="grid gap-6 p-4 sm:p-6 xl:grid-cols-[1fr_22rem]">
            <div className="min-w-0 space-y-6">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-slate-950">Dashboard</h1>
                <Button asChild className="bg-indigo-600 hover:bg-indigo-700">
                  <a href="#create">
                    <FilePlus2 className="h-4 w-4" />
                    New Task
                  </a>
                </Button>
              </div>

              <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard icon={ClipboardList} label="Total Tasks" value={taskList.length} tone="slate" />
                <StatCard icon={ListTodo} label="Todo" value={todoCount} tone="orange" />
                <StatCard icon={Timer} label="In Progress" value={doingCount} tone="indigo" />
                <StatCard icon={CheckCircle2} label="Done" value={doneCount} tone="emerald" />
              </section>

              <section id="tasks" className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-base font-bold text-slate-950">My Tasks</h2>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <BarChart3 className="h-4 w-4" />
                    RLS protected
                  </div>
                </div>

                <div className="space-y-3">
                  {taskList.length ? (
                    taskList.map((task) => <TaskCard key={task.id} task={task} />)
                  ) : (
                    <div className="rounded-lg border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
                      Chua co task nao. Tao task dau tien o panel ben phai.
                    </div>
                  )}
                </div>
              </section>

              <section className="grid gap-3 sm:grid-cols-3">
                {(["todo", "doing", "done"] as Task["status"][]).map((status) => (
                  <div key={status} className="rounded-lg border border-slate-200 bg-white p-4 text-sm shadow-sm">
                    <p className="font-bold text-slate-950">{statusTitles[status]}</p>
                    <p className="mt-1 text-slate-500">
                      {taskList.filter((task) => task.status === status).length} task
                    </p>
                  </div>
                ))}
              </section>
            </div>

            <div id="create">
              <TaskForm />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  tone,
}: {
  icon: typeof ClipboardList;
  label: string;
  value: number;
  tone: "slate" | "orange" | "indigo" | "emerald";
}) {
  const colors = {
    slate: "bg-slate-50 text-slate-700",
    orange: "bg-orange-50 text-orange-600",
    indigo: "bg-indigo-50 text-indigo-600",
    emerald: "bg-emerald-50 text-emerald-600",
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${colors[tone]}`}>
          <Icon className="h-5 w-5" />
        </span>
        <div>
          <p className="text-xs font-semibold text-slate-500">{label}</p>
          <p className="text-xl font-bold text-slate-950">{value}</p>
        </div>
      </div>
    </div>
  );
}
