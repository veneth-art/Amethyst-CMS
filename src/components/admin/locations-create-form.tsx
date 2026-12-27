"use client"




interface LocationsCreateFormProps {
  action: (fd: FormData) => void
  state: { ok: boolean; message: string } | null
}

export default function LocationsCreateForm({
  action,
  state,
}: LocationsCreateFormProps) {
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
            Address
          </label>
          <input
            name="address"
            required
            className="w-full rounded border border-sand bg-white px-4 py-3 text-ink font-body focus:border-amethyst focus:outline-none"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-5">
        <div className="space-y-2">
          <label className="block text-[10px] font-body font-medium text-ink/80 uppercase tracking-wider">
            Opens at
          </label>
          <input
            name="opens_at"
            type="time"
            required
            className="w-full rounded border border-sand bg-white px-4 py-3 text-ink font-body focus:border-amethyst focus:outline-none"
          />
        </div>
        <div className="space-y-2">
          <label className="block text-[10px] font-body font-medium text-ink/80 uppercase tracking-wider">
            Closes at
          </label>
          <input
            name="closes_at"
            type="time"
            required
            className="w-full rounded border border-sand bg-white px-4 py-3 text-ink font-body focus:border-amethyst focus:outline-none"
          />
        </div>
        <div className="space-y-2">
          <label className="block text-[10px] font-body font-medium text-ink/80 uppercase tracking-wider">
            Phone
          </label>
          <input
            name="phone"
            placeholder="+91 44 0000 0000"
            className="w-full rounded border border-sand bg-white px-4 py-3 text-ink font-body focus:border-amethyst focus:outline-none"
          />
        </div>
        <div className="space-y-2 flex items-end">
          <label className="block text-[10px] font-body font-medium text-ink/80 uppercase tracking-wider mb-1">
            Sort order
          </label>
          <input
            name="sort_order"
            type="number"
            defaultValue="0"
            className="w-full rounded border border-sand bg-white px-4 py-3 text-ink font-body focus:border-amethyst focus:outline-none"
          />
        </div>
      </div>
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-md bg-leaf px-5 py-3 text-white text-sm font-body font-medium hover:bg-amethyst transition-colors"
      >
        Create location
      </button>
      {state && !state.ok && (
        <p className="text-[10px] text-terracotta font-medium">
          {state.message}
        </p>
      )}
    </form>
  )
}
