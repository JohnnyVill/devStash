import { WorkspaceDashboard } from "@/components/dashboard/WorkspaceDashboard";

export default async function ItemTypePage({ params }: PageProps<"/items/[type]">) {
  const { type } = await params;
  return <WorkspaceDashboard typeSlug={type} />;
}
