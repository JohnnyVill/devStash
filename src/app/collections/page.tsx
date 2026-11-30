import type { Metadata } from "next";
import Link from "next/link";
import { RecentCollections } from "@/components/dashboard/RecentCollections";
import { getCollections } from "@/lib/db/collections";
import { getWorkspaceOwner } from "@/lib/db/workspace";

export const metadata: Metadata = { title: "Collections | DevStash" };

export default async function CollectionsPage() {
  const owner = await getWorkspaceOwner();
  const collections = owner ? await getCollections(owner.id) : [];

  return (
    <main className="mx-auto max-w-7xl px-5 py-9 sm:px-8 lg:px-12">
      <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground">
        Back to dashboard
      </Link>
      <h1 className="mt-5 text-2xl font-semibold tracking-tight">Collections</h1>
      <RecentCollections collections={collections} all />
    </main>
  );
}
