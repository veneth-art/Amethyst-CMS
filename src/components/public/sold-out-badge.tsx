interface SoldOutBadgeProps {
  className?: string
}

export default function SoldOutBadge({ className }: SoldOutBadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-body font-medium uppercase tracking-wider",
        "bg-terracotta text-white",
        className,
      ].filter(Boolean).join(" ")}
    >
      Sold out
    </span>
  )
}
