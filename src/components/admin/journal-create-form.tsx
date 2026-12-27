"use client"

import { useState } from "react"
import TiptapEditor from "@/components/admin/tiptap-editor"

interface JournalCreateFormProps {
  action: (fd: FormData) => void
}

export default function JournalCreateForm({
  action,
}: JournalCreateFormProps) {
  const [body, setBody] = useState<unknown>({ type: "doc", content: [] })

  return (
    <form action={action} className="space-y-5" method="POST">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label className="block text-[10px] font-body font-medium text-ink/80 uppercase tracking-wider">
            Title
          </label>
          <input
            name="title"
            required
            className="w-full rounded border border-sand bg-white px-4 py-3 text-ink font-body focus:border-amethyst focus:outline-none"
          />
        </div>
        <div className="space-y-2">
          <label className="block text-[10px] font-body font-medium text-ink/80 uppercase tracking-wider">
            Slug (URL)
          </label>
          <input
            name="slug"
            required
            placeholder="first-rain"
            className="w-full rounded border border-sand bg-white px-4 py-3 text-ink font-body focus:border-amethyst focus:outline-none"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label className="block text-[10px] font-body font-medium text-ink/80 uppercase tracking-wider">
            Author
          </label>
          <input
            name="author"
            placeholder="e.g. Garden Editor"
            className="w-full rounded border border-sand bg-white px-4 py-3 text-ink font-body focus:border-amethyst focus:outline-none"
          />
        </div>
        <div className="space-y-2 flex items-end">
          <label className="block text-[10px] font-body font-medium text-ink/80 uppercase tracking-wider mb-1">
            Status
          </label>
          <select
            name="status"
            className="w-full rounded border border-sand bg-white px-4 py-3 text-ink font-body focus:border-amethyst focus:outline-none"
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>
      </div>
      <div className="space-y-2">
        <label className="block text-[10px] font-body font-medium text-ink/80 uppercase tracking-wider">
          Cover image alt text
        </label>
        <input
          name="cover_alt"
          placeholder="e.g. Rain on garden leaves"
          className="w-full rounded border border-sand bg-white px-4 py-3 text-ink font-body focus:border-amethyst focus:outline-none"
        />
      </div>
      <div className="space-y-2">
        <label className="block text-[10px] font-body font-medium text-ink/80 uppercase tracking-wider">
          Body (rich text)
        </label>
        <TiptapEditor value={body} onChange={setBody} className="h-64" />
        <input
          name="body"
          value={JSON.stringify(body)}
          hidden
        />
      </div>
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-md bg-leaf px-5 py-3 text-white text-sm font-body font-medium hover:bg-amethyst transition-colors"
      >
        Create post
      </button>
    </form>
  )
}
