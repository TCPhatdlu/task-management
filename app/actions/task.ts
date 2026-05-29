"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

function text(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

async function requireUser() {
  if (!isSupabaseConfigured()) {
    redirect("/login?message=Can cau hinh Supabase trong .env.local truoc.");
  }

  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/login");
  }

  return { supabase, user };
}


export async function createTask(formData: FormData) {
  const title = text(formData, "title");
  const description = text(formData, "description");
  const imageUrl = text(formData, "image_url");

  console.log("CREATE TASK CALLED");
  console.log("TITLE:", title);

  if (!title) {
    throw new Error("Title is required");
  }

  const { supabase, user } = await requireUser();

  const { data, error } = await supabase
    .from("tasks")
    .insert({
      user_id: user.id,
      title,
      description: description || null,
      image_url: imageUrl || null,
      status: "todo",
    })
    .select()
    .single();

  if (error) {
    console.error("INSERT ERROR:", error);
    throw new Error(error.message);
  }

  console.log("TASK CREATED:", data);

  revalidatePath("/dashboard");

  return data;
}
export async function updateTaskStatus(formData: FormData) {
  const id = text(formData, "id");
  const status = text(formData, "status");

  if (!id || !["todo", "doing", "done"].includes(status)) {
    return;
  }

  const { supabase } = await requireUser();
  const { error } = await supabase.from("tasks").update({ status }).eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");
}

export async function deleteTask(formData: FormData) {
  const id = text(formData, "id");

  if (!id) {
    return;
  }

  const { supabase } = await requireUser();
  const { error } = await supabase.from("tasks").delete().eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");
}
