import { notFound } from "next/navigation";
import { Dashboard } from "./Dashboard";
import { RecentCollections } from "./RecentCollections";
import { getItemTypeSlug } from "./item-type-presentation";
import { getCollections } from "@/lib/db/collections";
import { getItems, getSystemItemTypes } from "@/lib/db/items";
import { getWorkspaceOwner } from "@/lib/db/workspace";

export async function WorkspaceDashboard({ typeSlug }: { typeSlug?: string }) {
  const owner = await getWorkspaceOwner();
  const [itemTypes, collections, items] = await Promise.all([
    getSystemItemTypes(),
    owner ? getCollections(owner.id) : [],
    owner ? getItems(owner.id) : [],
  ]);
  const itemType = itemTypes.find(type => getItemTypeSlug(type.name) === typeSlug);
  if (typeSlug !== undefined && !itemType) notFound();

  return (
    <Dashboard
      key={itemType?.id ?? "all"}
      initialFilter={itemType?.id}
      items={items}
      itemTypes={itemTypes}
      collections={collections}
      collectionSection={<RecentCollections collections={collections.slice(0, 6)} />}
    />
  );
}
