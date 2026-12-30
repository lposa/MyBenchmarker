import styles from "./TitleCard.module.scss";
import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { ButtonLink } from "@/components/ButtonLink/ButtonLink";
import { Heading } from "@/elements/Heading/Heading";
import { Paragraph } from "@/elements/Paragraph/Paragraph";
import { VerdictBadge } from "@/components/VerdictBadge/VerdictBadge";
import type { MediaType, Review, TitleSummary } from "@/lib/types";

const MEDIA_TYPE_LABELS: Record<MediaType, string> = {
  movie: "Movie",
  tv: "TV show",
};

interface ITitleCard {
  title: TitleSummary[];
  /** Shows a 2:1 poster, for a card that spans the full width. */
  wide?: boolean;
}

export const TitleCard = ({ title, wide = false }: ITitleCard) => {
  const renderReviews = (reviews: Review[]) => {
    if (!reviews.length) {
      return (
        <Paragraph size="lg">
          Nobody in your Benchmark has reviewed this yet.
        </Paragraph>
      );
    }

    return reviews.map((review, index) => (
      <div key={`${index}-review`} className={styles.reviewContainer}>
        <Paragraph>{review.reviewDescription}</Paragraph>
        <div className={styles.reviewRecommendationContainer}>
          <VerdictBadge recommendation={review.recommendation} />
          <Paragraph>{review.name}</Paragraph>
        </div>
      </div>
    ));
  };

  return title.map((item) => {
    const mediaHref = `/media/${item.mediaType}/${item.id}`;

    return (
      <article
        key={`${item.mediaType}-${item.id}`}
        className={styles.titleCardContainer}
      >
        <div className={styles.titleCardContainerLeft}>
          <Link
            href={mediaHref}
            className={styles.posterLink}
            aria-label={item.title}
          >
            <Image
              className={clsx(styles.poster, wide && styles.wide)}
              src={item.imageUrl}
              alt=""
              width={500}
              height={750}
            />
          </Link>
          {item.streamingUrl && (
            <ButtonLink
              href={item.streamingUrl}
              variant="secondary"
              className={styles.watchLink}
              aria-label={`Where to watch ${item.title}`}
            >
              Where to watch
            </ButtonLink>
          )}
        </div>
        <div className={styles.titleCardContainerRight}>
          <div className={styles.titleContainer}>
            <Heading as="h2" size="sm">
              <Link href={mediaHref}>{item.title}</Link>
            </Heading>
            <Paragraph size="sm">
              {MEDIA_TYPE_LABELS[item.mediaType]}, {item.releaseYear}
            </Paragraph>
          </div>
          {renderReviews(item.reviews)}
        </div>
      </article>
    );
  });
};
