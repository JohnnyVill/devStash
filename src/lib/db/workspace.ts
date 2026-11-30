import "server-only";

import { connection } from "next/server";
import { prisma } from "@/lib/prisma";

export async function getWorkspaceOwner() {
  await connection();

  // Use the demo workspace until authentication supplies the current user ID.
  return prisma.user.findUnique({
    where: { email: "demo@devstash.io" },
    select: { id: true },
  });
}
