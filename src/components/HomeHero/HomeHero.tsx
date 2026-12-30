import styles from "./HomeHero.module.scss";
import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink/ButtonLink";
import { Hero } from "@/components/Hero/Hero";
import { VerdictBadge } from "@/components/VerdictBadge/VerdictBadge";
import { Heading } from "@/elements/Heading/Heading";
import { Paragraph } from "@/elements/Paragraph/Paragraph";
import type { TitleDetails } from "@/lib/types";

interface IHomeHeroProps {
  title: TitleDetails;
}

export const HomeHero = ({ title }: IHomeHeroProps) => {
  const mediaHref = `/media/${title.mediaType}/${title.id}`;
  const review = title.reviews.at(0);

  return (
    <Hero imageUrl={title.backdropUrl} imageAlt="">
      <Heading as="h2" size="xl">
        <Link href={mediaHref}>{title.title}</Link>
      </Heading>
      {review ? (
        <div className={styles.reviewer}>
          <VerdictBadge recommendation={review.recommendation} onDark />
          <Paragraph>{review.name}</Paragraph>
        </div>
      ) : (
        <Paragraph size="lg">
          Nobody in your Benchmark has reviewed this yet.
        </Paragraph>
      )}
      <div className={styles.buttons}>
        {review && (
          <ButtonLink
            href={mediaHref}
            aria-label={`See reviews of ${title.title}`}
          >
            See reviews
          </ButtonLink>
        )}
        {title.streamingUrl && (
          <ButtonLink
            href={title.streamingUrl}
            variant="secondary"
            aria-label={`Where to watch ${title.title}`}
          >
            Where to watch
          </ButtonLink>
        )}
      </div>
    </Hero>
  );
};
