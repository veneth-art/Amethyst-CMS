"use client"

import { useState } from "react"
import ImageUpload from "@/components/admin/image-upload"

interface BouquetsCreateFormProps {
  action: (fd: FormData) => void
}

export default function BouquetsCreateForm({
  action,
}: BouquetsCreateFormProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [imagePath, setImagePath] = useState<string | null>(null)

  return (
    <form action={action} className="space-y-5" method="POST">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label className="block text-[10px] font-body font-medium text-ink/80 uppercase tracking-wider">
            Name
          </label>
          <input
            name="name"
            required
            className="w-full rounded border border-sand bg-white px-4 py-3 text-ink font-body focus:border-amethyst focus:outline-none"
          />
        </div>
        <div className="space-y-2">
          <label className="block text-[10px] font-body font-medium text-ink/80 uppercase tracking-wider">
            Occasion
          </label>
          <input
            name="occasion"
            placeholder="e.g. Birthday, Wedding"
            className="w-full rounded border border-sand bg-white px-4 py-3 text-ink font-body focus:border-amethyst focus:outline-none"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label className="block text-[10px] font-body font-medium text-ink/80 uppercase tracking-wider">
            Starting price
          </label>
          <input
            name="starting_price"
            type="number"
            step="0.01"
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
          Image
        </label>
        <div className="flex items-end gap-3">
          {imageUrl && (
            <div className="aspect-square rounded border border-sand overflow-hidden">
              <img src={imageUrl} alt="Bouquet" className="w-full h-full object-cover" />
            </div>
          )}
          <ImageUpload
            onUpload={(url, path) => {
              setImageUrl(url)
              setImagePath(path)
            }}
          />
        </div>
        <input
          name="image_path"
          value={imagePath ?? ""}
          hidden
        />
        <input
          name="image_alt"
          value="Bouquet"
          hidden
        />
      </div>
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-md bg-leaf px-5 py-3 text-white text-sm font-body font-medium hover:bg-amethyst transition-colors"
      >
        Create bouquet
      </button>
    </form>
  )
}
