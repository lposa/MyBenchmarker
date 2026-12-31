import { notFound } from "next/navigation";
import { MediaHero } from "@/components/MediaHero/MediaHero";
import { sampleTitleDetails } from "@/lib/sample-data";
import { ReviewList } from "@/components/ReviewList/ReviewList";

// The pages to build ahead of time. Only the sample title until MB-13.
export function generateStaticParams() {
  const { mediaType, id } = sampleTitleDetails;
  return [{ mediaType, id: String(id) }];
}

export default async function MediaPage({
  params,
}: PageProps<"/media/[mediaType]/[id]">) {
  const { mediaType, id } = await params;
  const title = sampleTitleDetails; // MB-13: load it from the API instead

  if (mediaType !== title.mediaType || id !== String(title.id)) {
    notFound();
  }

  return (
    <main>
      <MediaHero title={title} />
      <ReviewList reviews={title.reviews} />
    </main>
  );
}
