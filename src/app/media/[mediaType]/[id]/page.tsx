import { Suspense } from "react";
import { notFound } from "next/navigation";
import { MediaHero } from "@/components/MediaHero/MediaHero";
import { ReviewList } from "@/components/ReviewList/ReviewList";
import { dhobyService } from "@/lib/services/dhoby";

type MediaPageProps = PageProps<"/media/[mediaType]/[id]">;

async function Media({ params }: MediaPageProps) {
  const { mediaType, id } = await params;

  if (mediaType !== "movie" && mediaType !== "tv") notFound();

  const title = await dhobyService.getMediaById(mediaType, id);

  if (!title) notFound();

  return (
    <>
      <MediaHero title={title} />
      <ReviewList reviews={title.reviews} />
    </>
  );
}

export default function MediaPage(props: MediaPageProps) {
  return (
    <main>
      <Suspense fallback={<p>Loading title…</p>}>
        <Media {...props} />
      </Suspense>
    </main>
  );
}
