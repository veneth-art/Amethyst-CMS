"use client"

interface PreviewBannerProps {
  preview: boolean
}

/**
 * Shown to logged-in staff when preview mode is active, so they know drafts
 * are visible (rule 7: Preview shows drafts to logged-in staff only).
 */
export default function PreviewBanner({ preview }: PreviewBannerProps) {
  if (!preview) return null
  return (
    <div className="bg-amethyst text-white border-b border-amethyst/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-body font-bold uppercase tracking-wider">
            Preview mode
          </span>
          <span className="text-[11px] font-body opacity-90">
            Drafts are visible to you only. Log out or remove ?preview to see
            the public site.
          </span>
        </div>
      </div>
    </div>
  )
}
