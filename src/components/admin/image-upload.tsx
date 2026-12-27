"use client"

import { useState } from "react"
import { uploadImage, type UploadImageResult } from "@/lib/actions/upload"

interface ImageUploadProps {
  onUpload: (url: string, path: string) => void
  className?: string
}

export default function ImageUpload({
  onUpload,
  className,
}: ImageUploadProps) {
  const [result, setResult] = useState<UploadImageResult | null>(null)
  const [isUploading, setIsUploading] = useState(false)

  async function handleFiles(files: FileList) {
    const file = files[0]
    if (!file) return
    setIsUploading(true)
    const res = await uploadImage(file)
    setResult(res)
    setIsUploading(false)
    if (res.ok) {
      onUpload(res.url, res.path)
    }
  }

  return (
    <div className={["border border-dashed border-sand rounded-lg bg-ivory/50 flex flex-col items-center justify-center p-6 text-center hover:border-amethyst/50 transition-colors", className].filter(Boolean).join(" ")}>
      <input
        type="file"
        accept="image/*"
        onChange={(e) => handleFiles(e.target.files!)}
        className="sr-only"
      />
      <button
        type="button"
        onClick={() =>
          (document.querySelector('input[type="file"]') as HTMLInputElement)?.click()
        }
        disabled={isUploading}
        className="flex flex-col items-center gap-2 text-sm font-body text-amethyst font-medium hover:text-leaf transition-colors"
      >
        {isUploading ? "Uploading…" : "Choose image"}
        <span className="text-[10px] text-ink/40 uppercase tracking-wider">
          JPG · PNG · WEBP · GIF · max 5 MB
        </span>
      </button>
      {result && !result.ok && (
        <p className="mt-2 text-[10px] text-terracotta font-medium">
          {result.message}
        </p>
      )}
    </div>
  )
}
