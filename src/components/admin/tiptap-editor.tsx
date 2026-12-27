"use client"

import {
  EditorContent,
  JSONContent,
  useEditor,
} from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import Image from "@tiptap/extension-image"
import Link from "@tiptap/extension-link"
import { useEffect } from "react"

interface TiptapEditorProps {
  value: unknown
  onChange: (json: unknown) => void
  className?: string
}

/**
 * Tiptap rich text editor. Content is stored as Tiptap JSON in the
 * `journal_posts.body` jsonb column.
 */
export default function TiptapEditor({
  value,
  onChange,
  className,
}: TiptapEditorProps) {
  const editor = useEditor(
    {
      extensions: [
        StarterKit.configure({
          heading: {
            levels: [1, 2, 3],
          },
        }),
        Image.extend({
          addAttributes() {
            return {
              src: {
                default: null,
                required: true,
                parseHTML: (element) => element.getAttribute("src"),
              },
              alt: {
                default: null,
                required: false,
                parseHTML: (element) => element.getAttribute("alt"),
              },
            }
          },
        }),
        Link.configure({
          openOnClick: false,
        }),
      ],
      content: value as JSONContent,
      editable: true,
      autofocus: false,
      onUpdate: ({ editor }) => {
        onChange(editor.getJSON())
      },
    },
    []
  )

  // Sync external value changes into the editor.
  useEffect(() => {
    if (JSON.stringify(editor.getJSON()) !== JSON.stringify(value || {})) {
      editor.commands.setContent(
        (value ?? { type: "doc", content: [] }) as JSONContent
      )
    }
  }, [value, editor])

  if (!editor) {
    return (
      <div className={["flex h-full flex-col", className].filter(Boolean).join(" ")}>
        <div className="flex-1 border border-sand rounded flex items-center justify-center p-4 text-ink/40 text-sm font-body italic">
          Editor loading…
        </div>
      </div>
    )
  }

  return (
    <div className={["flex h-full flex-col", className].filter(Boolean).join(" ")}>
      <EditorContent editor={editor} />
    </div>
  )
}
