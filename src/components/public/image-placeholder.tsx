"use client"

import Image from "next/image"

interface ImagePlaceholderProps {
  src: string | null
  alt: string
  width?: number
  height?: number
  className?: string
}

/**
 * Renders an image when a path exists, otherwise a neutral placeholder box.
 * Every public image carries alt text (accessibility rule).
 */
export default function ImagePlaceholder({
  src,
  alt,
  width,
  height,
  className,
}: ImagePlaceholderProps) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={className}
        sizes="(max-width: 640px) 100vw, 640px"
        priority={false}
      />
    )
  }
  return (
    <div
      className={[
        "flex flex-col items-center justify-center rounded border border-sand bg-ivory text-ink/40 text-sm font-body",
        className,
      ].filter(Boolean).join(" ")}
      style={{
        width: width ?? 240,
        height: height ?? 160,
      }}
      aria-hidden="true"
    >
      <span className="text-[10px] uppercase tracking-widest">image</span>
      <span className="mt-1">{alt}</span>
    </div>
  )
}
