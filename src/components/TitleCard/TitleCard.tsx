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
  title: TitleSummary;
  /** Fills the whole grid row on desktop. */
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

  const mediaHref = `/media/${title.mediaType}/${title.id}`;

  return (
    <article className={clsx(styles.titleCardContainer, wide && styles.wide)}>
      <div className={styles.titleCardContainerLeft}>
        <Link
          href={mediaHref}
          className={styles.posterLink}
          aria-label={title.title}
        >
          <Image
            className={styles.poster}
            src={title.imageUrl}
            alt=""
            width={500}
            height={750}
          />
        </Link>
        {title.streamingUrl && (
          <ButtonLink
            href={title.streamingUrl}
            variant="secondary"
            className={styles.watchLink}
            aria-label={`Where to watch ${title.title}`}
          >
            Where to watch
          </ButtonLink>
        )}
      </div>
      <div className={styles.titleCardContainerRight}>
        <div className={styles.titleContainer}>
          <Heading as="h2" size="sm">
            <Link href={mediaHref}>{title.title}</Link>
          </Heading>
          <Paragraph size="sm">
            {MEDIA_TYPE_LABELS[title.mediaType]}, {title.releaseYear}
          </Paragraph>
        </div>
        {renderReviews(title.reviews)}
      </div>
    </article>
  );
};
