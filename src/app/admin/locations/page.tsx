import {
  getAdminLocations,
  type Location,
} from "@/lib/data"
import {
  updateLocationAction,
  deleteLocationAction,
  createLocationAction,
} from "@/lib/actions/locations"
import LocationsCreateForm from "@/components/admin/locations-create-form"
import Link from "next/link"

export default async function AdminLocations() {
  const locations = await getAdminLocations()

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-semibold text-ink tracking-tight">
            Locations
          </h1>
          <p className="mt-1 text-sm text-ink/60 font-body">
            Opening hours and contact details for the three spaces.
          </p>
        </div>
        <Link
          href="/visit"
          className="inline-flex items-center gap-2 text-amethyst font-body font-medium text-sm"
          target="_blank"
          rel="noopener noreferrer"
        >
          View visit page &rarr;
        </Link>
      </div>

      <section className="border border-sand rounded p-6">
        <h2 className="font-heading text-xl font-semibold text-ink mb-5">
          Create location
        </h2>
        <LocationsCreateForm action={createLocationAction} state={null} />
      </section>

      <section className="border border-sand rounded overflow-hidden">
        <div className="border-b border-sand bg-leaf/30 p-4">
          <h2 className="font-heading text-lg font-semibold text-ink">
            All locations
          </h2>
        </div>
        <div className="divide-y divide-sand">
          {locations.length > 0 ? (
            locations.map((l) => (
              <LocationRow key={l.id} location={l} />
            ))
          ) : (
            <div className="p-12 text-center">
              <p className="text-ink/50 font-body">
                No locations yet. Create one above.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

function LocationRow({ location }: { location: Location }) {
  return (
    <div className="p-4 flex flex-col sm:flex-row sm:items-center gap-4 border-b border-sand/30 last:border-0 group hover:bg-ink/1 transition-colors">
      <div className="flex-1">
        <p className="font-body font-medium text-ink">{location.name}</p>
        <p className="text-[10px] font-body text-ink/50">
          {location.address}
        </p>
        <p className="text-[10px] font-body text-ink/50">
          {location.opens_at} &ndash; {location.closes_at}, daily
        </p>
        {location.phone && (
          <p className="text-[10px] font-body text-ink/50">{location.phone}</p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <EditForm location={location} />
        <form
          action={deleteLocationAction}
          className="inline"
          method="POST"
          onSubmit={(e) => {
            if (!window.confirm("Delete this location?")) {
              e.preventDefault()
            }
          }}
        >
          <input type="hidden" name="id" value={location.id} />
          <button
            type="submit"
            className="text-[10px] font-body font-medium text-terracotta hover:underline"
          >
            Delete
          </button>
        </form>
      </div>
    </div>
  )
}

function EditForm({ location }: { location: Location }) {
  return (
    <form action={updateLocationAction} className="space-y-2" method="POST">
      <input type="hidden" name="id" value={location.id} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <input
          name="name"
          defaultValue={location.name}
          className="w-full rounded border border-sand bg-white px-2.5 py-1.5 text-[11px] font-body text-ink focus:border-amethyst focus:outline-none"
        />
        <input
          name="address"
          defaultValue={location.address}
          className="w-full rounded border border-sand bg-white px-2.5 py-1.5 text-[11px] font-body text-ink focus:border-amethyst focus:outline-none"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <input
          name="opens_at"
          type="time"
          defaultValue={location.opens_at}
          className="w-full rounded border border-sand bg-white px-2.5 py-1.5 text-[11px] font-body text-ink focus:border-amethyst focus:outline-none"
        />
        <input
          name="closes_at"
          type="time"
          defaultValue={location.closes_at}
          className="w-full rounded border border-sand bg-white px-2.5 py-1.5 text-[11px] font-body text-ink focus:border-amethyst focus:outline-none"
        />
        <input
          name="phone"
          defaultValue={location.phone ?? ""}
          className="w-full rounded border border-sand bg-white px-2.5 py-1.5 text-[11px] font-body text-ink focus:border-amethyst focus:outline-none"
        />
      </div>
      <div className="flex items-end gap-2">
        <button
          type="submit"
          className="text-[10px] font-body font-medium text-amethyst hover:underline"
        >
          Save
        </button>
      </div>
    </form>
  )
}
