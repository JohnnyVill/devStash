import { Archive, File, Star } from "lucide-react";
import type { getCollections } from "@/lib/db/collections";
import { TYPE_COLORS as COLORS, TYPE_ICONS as ICONS } from "./item-type-presentation";

interface RecentCollectionsProps {
  collections: Awaited<ReturnType<typeof getCollections>>;
  all?: boolean;
}

export function RecentCollections({ collections, all = false }: RecentCollectionsProps) {
  return <section className="mt-9" aria-labelledby="collections-heading">
    <h2 id="collections-heading" className="mb-4 text-sm font-semibold">{all ? "All collections" : "Recent collections"}</h2>
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {collections.map(collection => <article key={collection.id} className={`min-w-0 rounded-xl border bg-sidebar p-4 ${COLORS[collection.contentTypes[0]?.color ?? ""] ?? "border-border text-muted-foreground"}`}>
        <div className="flex items-center justify-between gap-3"><Archive aria-hidden="true" className="size-5" />{collection.isFavorite && <Star aria-label="Favorite collection" className="size-4 fill-yellow-400 text-yellow-400" />}</div>
        <h3 className="mt-4 text-xs font-semibold text-foreground">{collection.name}</h3>
        <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">{collection.description}</p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[10px] text-muted-foreground">{collection.itemCount} {collection.itemCount === 1 ? "item" : "items"}</p>
          <div className="flex flex-wrap gap-2">{collection.contentTypes.map(type => {
            const Icon = ICONS[type.icon ?? ""] ?? File;
            return <span key={type.id} title={type.name} className={COLORS[type.color ?? ""] ?? "text-muted-foreground"}><Icon aria-hidden="true" className="size-3.5" /><span className="sr-only">{type.name}</span></span>;
          })}</div>
        </div>
      </article>)}
    </div>
    {!collections.length && <p className="rounded-xl border border-dashed p-6 text-xs text-muted-foreground">{all ? "Your collections will appear here." : "Your recent collections will appear here."}</p>}
  </section>;
}
