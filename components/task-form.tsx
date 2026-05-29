"use client";

import { useRef, useState } from "react";
import { X } from "lucide-react";

import { createTask } from "@/app/actions/task";
import UploadImage from "@/components/upload-image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function TaskForm() {
  const formRef = useRef<HTMLFormElement>(null);

  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>,
  ) {
    e.preventDefault();

    try {
      setLoading(true);

      const formData = new FormData(e.currentTarget);

      formData.set("image_url", imageUrl);

      console.log("SUBMIT TASK");

      await createTask(formData);

      formRef.current?.reset();
      setImageUrl("");

      window.location.reload();
    } catch (error) {
      console.error(error);
      alert("Create task failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <aside className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-base font-bold text-slate-950">
          Create New Task
        </h2>

        <button
          type="button"
          aria-label="Close form"
          className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        <div className="space-y-2">
          <label
            htmlFor="title"
            className="text-xs font-bold text-slate-700"
          >
            Title
          </label>

          <Input
            id="title"
            name="title"
            placeholder="Nhap tieu de cong viec"
            required
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="description"
            className="text-xs font-bold text-slate-700"
          >
            Description
          </label>

          <Textarea
            id="description"
            name="description"
            placeholder="Nhap mo ta cong viec"
            rows={5}
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="status-note"
            className="text-xs font-bold text-slate-700"
          >
            Status
          </label>

          <Input
            id="status-note"
            value="Todo"
            readOnly
          />
        </div>

        <div className="space-y-2">
          <p className="text-xs font-bold text-slate-700">
            Image optional
          </p>

          <UploadImage
            value={imageUrl}
            onUploadComplete={setImageUrl}
          />
        </div>

        <div className="flex gap-3 pt-4">
          <Button
            type="reset"
            variant="outline"
            className="flex-1"
          >
            Cancel
          </Button>

          <Button
            type="submit"
            disabled={loading}
            className="flex-1 bg-indigo-600 hover:bg-indigo-700"
          >
            {loading
              ? "Creating..."
              : "Create Task"}
          </Button>
        </div>
      </form>
    </aside>
  );
}