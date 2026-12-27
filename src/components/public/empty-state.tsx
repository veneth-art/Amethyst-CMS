interface EmptyStateProps {
  title: string
  hint?: string
}

export default function EmptyState({ title, hint }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <p className="text-xl font-heading text-ink">{title}</p>
      {hint && (
        <p className="mt-4 text-base text-ink/60 font-body">{hint}</p>
      )}
    </div>
  )
}
