import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type Task = {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  image_url: string | null;
  status: "todo" | "doing" | "done";
  created_at: string;
  updated_at: string;
};
