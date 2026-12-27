"use client"

import { useState } from "react"
import {
  type CollectionActionResult,
} from "@/lib/actions/collections"
import ImageUpload from "@/components/admin/image-upload"

interface CollectionsCreateFormProps {
  action: (fd: FormData) => void
  state: CollectionActionResult | null
}

export default function CollectionsCreateForm({
  action,
  state,
}: CollectionsCreateFormProps) {
  const [images, setImages] = useState<string[]>([])
  const [imagePaths, setImagePaths] = useState<string[]>([])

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
            type="text"
            required
            placeholder="monsoon-garden"
            className="w-full rounded border border-sand bg-white px-4 py-3 text-ink font-body focus:border-amethyst focus:outline-none"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="space-y-2">
          <label className="block text-[10px] font-body font-medium text-ink/80 uppercase tracking-wider">
            Designer
          </label>
          <input
            name="designer"
            placeholder="e.g. A. Rao"
            className="w-full rounded border border-sand bg-white px-4 py-3 text-ink font-body focus:border-amethyst focus:outline-none"
          />
        </div>
        <div className="space-y-2">
          <label className="block text-[10px] font-body font-medium text-ink/80 uppercase tracking-wider">
            Season
          </label>
          <input
            name="season"
            placeholder="e.g. Monsoon"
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
          Gallery images
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {images.map((url, i) => (
            <div key={i} className="aspect-square rounded border border-sand overflow-hidden relative group">
              <img src={url} alt="Gallery" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => {
                  setImages(images.filter((_, idx) => idx !== i))
                  setImagePaths(imagePaths.filter((_, idx) => idx !== i))
                }}
                className="absolute top-1 right-1 bg-black/60 text-white rounded px-1.5 py-0.5 text-[10px] hover:bg-black/90"
              >
                &times;
              </button>
            </div>
          ))}
          <ImageUpload
            onUpload={(url, path) => {
              setImages([...images, url])
              setImagePaths([...imagePaths, path])
            }}
          />
        </div>
        <input
          name="images"
          value={JSON.stringify(imagePaths)}
          hidden
        />
      </div>
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-md bg-leaf px-5 py-3 text-white text-sm font-body font-medium hover:bg-amethyst transition-colors"
      >
        Create collection
      </button>
      {state && !state.ok && (
        <p className="text-[10px] text-terracotta font-medium">
          {state.message}
        </p>
      )}
    </form>
  )
}
