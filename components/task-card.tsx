import Image from "next/image";
import { MoreVertical, Trash2 } from "lucide-react";
import { deleteTask, updateTaskStatus } from "@/app/actions/task";
import { Button } from "@/components/ui/button";
import type { Task } from "@/lib/utils";

const statusMeta = {
  todo: {
    label: "Todo",
    className: "bg-orange-50 text-orange-600",
  },
  doing: {
    label: "In Progress",
    className: "bg-indigo-50 text-indigo-600",
  },
  done: {
    label: "Done",
    className: "bg-emerald-50 text-emerald-600",
  },
};

function nextStatus(status: Task["status"]) {
  if (status === "todo") return "doing";
  if (status === "doing") return "done";
  return "todo";
}

export default function TaskCard({ task }: { task: Task }) {
  const createdAt = new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(task.created_at));

  return (
    <article className="grid grid-cols-[4.5rem_1fr_auto_auto] items-center gap-4 rounded-lg border border-slate-200 bg-white px-3 py-3 shadow-sm sm:grid-cols-[4.5rem_1fr_auto_auto_auto]">
      <div className="relative h-12 w-[4.5rem] overflow-hidden rounded-md bg-slate-100">
        {task.image_url ? (
          <Image src={task.image_url} alt={task.title} fill sizes="72px" className="object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs font-bold text-slate-400">
            TASK
          </div>
        )}
      </div>

      <div className="min-w-0">
        <h3 className="truncate text-sm font-bold text-slate-950">{task.title}</h3>
        <p className="mt-1 truncate text-xs text-slate-500">{task.description || "No description"}</p>
      </div>

      <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${statusMeta[task.status].className}`}>
        {statusMeta[task.status].label}
      </span>
      <span className="hidden text-xs font-medium text-slate-500 sm:inline">{createdAt}</span>

      <div className="flex items-center gap-1">
        <form action={updateTaskStatus}>
          <input type="hidden" name="id" value={task.id} />
          <input type="hidden" name="status" value={nextStatus(task.status)} />
          <Button type="submit" variant="ghost" size="icon" aria-label="Change task status">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </form>
        <form action={deleteTask}>
          <input type="hidden" name="id" value={task.id} />
          <Button type="submit" variant="ghost" size="icon" aria-label="Delete task">
            <Trash2 className="h-4 w-4 text-rose-500" />
          </Button>
        </form>
      </div>
    </article>
  );
}
