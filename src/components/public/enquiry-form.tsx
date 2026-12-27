"use client"

import { useActionState } from "react"
import { submitEnquiry } from "@/lib/actions/enquiries"

const DEMO_NOTICE =
  "Demo form. No booking or order is made. Please do not enter real personal details."

interface EnquiryFormProps {
  type: "table" | "flower" | "event"
  eventId?: string
  seatsLeft?: number
  buttonLabel?: string
}

export default function EnquiryForm({
  type,
  eventId,
  seatsLeft,
  buttonLabel,
}: EnquiryFormProps) {
  const [state, formAction, isPending] = useActionState(submitEnquiry, null)

  return (
    <form action={formAction} className="space-y-5" method="POST">
      <input type="hidden" name="type" value={type} aria-hidden="true" />
      {eventId && (
        <input type="hidden" name="event_id" value={eventId} aria-hidden="true" />
      )}
      {/* Honeypot — must stay empty */}
      <input
        type="text"
        name="_honeypot"
        tabIndex={-1}
        autoComplete="off"
        style={{
          position: "absolute",
          left: "-9999px",
          width: "1px",
          height: "1px",
          overflow: "hidden",
        }}
        aria-hidden="true"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="block text-sm font-body text-ink">Name</label>
          <input
            name="name"
            type="text"
            required
            className="w-full rounded border border-sand bg-white px-3 py-2 text-ink focus:border-amethyst focus:outline-none transition-colors disabled:opacity-50"
            disabled={isPending}
          />
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-body text-ink">Phone or email</label>
          <input
            name="contact"
            type="text"
            required
            className="w-full rounded border border-sand bg-white px-3 py-2 text-ink focus:border-amethyst focus:outline-none transition-colors disabled:opacity-50"
            disabled={isPending}
          />
        </div>
      </div>
      {type === "event" && (
        <div className="space-y-2">
          <label className="block text-sm font-body text-ink">Guests</label>
          <input
            name="guests"
            type="number"
            min="1"
            max={seatsLeft ? Math.min(20, seatsLeft) : 20}
            defaultValue="1"
            className="w-full rounded border border-sand bg-white px-3 py-2 text-ink focus:border-amethyst focus:outline-none transition-colors disabled:opacity-50"
            disabled={isPending}
          />
        </div>
      )}
      {(type === "table" || type === "event") && (
        <div className="space-y-2">
          <label className="block text-sm font-body text-ink">
            Preferred date &amp; time
          </label>
          <input
            name="preferred_at"
            type="datetime-local"
            className="w-full rounded border border-sand bg-white px-3 py-2 text-ink focus:border-amethyst focus:outline-none transition-colors disabled:opacity-50"
            disabled={isPending}
          />
        </div>
      )}
      <div className="space-y-2">
        <label className="block text-sm font-body text-ink">Message</label>
        <textarea
          name="message"
          rows={3}
          className="w-full rounded border border-sand bg-white px-3 py-2 text-ink focus:border-amethyst focus:outline-none transition-colors disabled:opacity-50"
          disabled={isPending}
        ></textarea>
      </div>
      <button
        type="submit"
        disabled={isPending}
        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-leaf text-white text-sm font-medium hover:bg-amethyst transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isPending ? "Sending…" : buttonLabel ?? "Send"}
      </button>
      {state && (
        <p
          className={`text-sm font-body ${
            state.ok ? "text-leaf" : "text-terracotta"
          }`}
        >
          {state.message}
        </p>
      )}
      <p className="text-xs text-ink/50 font-body">
        {DEMO_NOTICE}
      </p>
    </form>
  )
}
