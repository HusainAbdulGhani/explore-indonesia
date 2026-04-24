import Link from "next/link";
import { getServerSession } from "next-auth";
import { notFound, redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { EditDestinationClient } from "./edit-destination-client";

export default async function EditDestinationPage({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/auth/login?callbackUrl=/admin");
  if (session.user.role !== "ADMIN") redirect("/");

  const destination = await prisma.destination.findUnique({
    where: { id: params.id },
    include: {
      images: { orderBy: { order: "asc" } },
      categories: { include: { category: true } },
    },
  });

  if (!destination) notFound();

  return (
    <div className="container space-y-6 py-10">
      <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
        <div className="text-sm text-muted-foreground">Admin</div>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">Edit Destination</h1>
        <p className="mt-2 text-muted-foreground">
          Update destination data and return to dashboard when done.
        </p>
        <Link href="/admin" className="mt-4 inline-block text-sm text-primary hover:underline">
          Back to dashboard
        </Link>
      </div>
      <EditDestinationClient
        destinationId={destination.id}
        initialValues={{
          title: destination.name,
          price: destination.startingPrice ?? 10000,
          description: destination.description,
          island: destination.island,
          categories: destination.categories.map((item) => item.category.type),
          status: destination.startingPrice ? "PUBLISHED" : "DRAFT",
          imageUrls: destination.images.map((item) => item.url),
          mapEmbedUrl: destination.howToGetThere ?? "",
        }}
      />
    </div>
  );
}
