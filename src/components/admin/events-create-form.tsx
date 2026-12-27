"use client"




interface EventsCreateFormProps {
  action: (fd: FormData) => void
}

export default function EventsCreateForm({
  action,
}: EventsCreateFormProps) {
  const now = new Date()
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset())
  const tomorrow = new Date(now)
  tomorrow.setDate(tomorrow.getDate() + 1)

  const localNow = now.toISOString().slice(0, 16)
  const localTomorrow = tomorrow.toISOString().slice(0, 16)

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
            placeholder="floral-workshop"
            className="w-full rounded border border-sand bg-white px-4 py-3 text-ink font-body focus:border-amethyst focus:outline-none"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label className="block text-[10px] font-body font-medium text-ink/80 uppercase tracking-wider">
            Starts at
          </label>
          <input
            name="starts_at"
            type="datetime-local"
            defaultValue={localNow}
            required
            className="w-full rounded border border-sand bg-white px-4 py-3 text-ink font-body focus:border-amethyst focus:outline-none"
          />
        </div>
        <div className="space-y-2">
          <label className="block text-[10px] font-body font-medium text-ink/80 uppercase tracking-wider">
            Ends at
          </label>
          <input
            name="ends_at"
            type="datetime-local"
            defaultValue={localTomorrow}
            required
            className="w-full rounded border border-sand bg-white px-4 py-3 text-ink font-body focus:border-amethyst focus:outline-none"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label className="block text-[10px] font-body font-medium text-ink/80 uppercase tracking-wider">
            Seats
          </label>
          <input
            name="seats"
            type="number"
            min="0"
            defaultValue="20"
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
          Description intro
        </label>
        <textarea
          name="description_intro"
          rows={2}
          className="w-full rounded border border-sand bg-white px-4 py-3 text-ink font-body focus:border-amethyst focus:outline-none"
        />
      </div>
      <div className="space-y-2">
        <label className="block text-[10px] font-body font-medium text-ink/80 uppercase tracking-wider">
          Description details
        </label>
        <textarea
          name="description_details"
          rows={3}
          className="w-full rounded border border-sand bg-white px-4 py-3 text-ink font-body focus:border-amethyst focus:outline-none"
        />
      </div>
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-md bg-leaf px-5 py-3 text-white text-sm font-body font-medium hover:bg-amethyst transition-colors"
      >
        Create event
      </button>
    </form>
  )
}
