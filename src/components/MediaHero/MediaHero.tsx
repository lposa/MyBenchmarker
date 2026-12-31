import styles from "./MediaHero.module.scss";
import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink/ButtonLink";
import { Hero } from "@/components/Hero/Hero";
import { Heading } from "@/elements/Heading/Heading";
import { Paragraph } from "@/elements/Paragraph/Paragraph";
import type { TitleDetails } from "@/lib/types";

// Titles longer than "Creed III" get the smaller heading, so they fit on phones.
const MAX_BIG_TITLE_LENGTH = 9;

interface IMediaHeroProps {
  title: TitleDetails;
}

export const MediaHero = ({ title }: IMediaHeroProps) => {
  const typeLabel = title.mediaType === "movie" ? "Movie" : "TV show";
  const releaseYear = title.releaseDate.slice(0, 4);
  const isLongTitle = title.title.length > MAX_BIG_TITLE_LENGTH;

  return (
    <Hero imageUrl={title.backdropUrl} imageAlt="">
      <Link href="/" className={styles.backLink}>
        <svg
          aria-hidden="true"
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M9 2 4 7l5 5" />
        </svg>
        All titles
      </Link>
      <Heading as="h1" size={isLongTitle ? "xl" : "xxl"}>
        {title.title}
      </Heading>
      <p className={styles.release}>
        {typeLabel}, {releaseYear}
      </p>
      <div className={styles.description}>
        <Paragraph size="lg">{title.description}</Paragraph>
      </div>
      {title.streamingUrl ? (
        <div className={styles.streaming}>
          <ButtonLink href={title.streamingUrl}>Where to watch</ButtonLink>
          {title.streamingService && (
            <p>On {title.streamingService} in your region</p>
          )}
        </div>
      ) : (
        <p className={styles.unavailable}>
          Not on a streaming service in your region right now. Try another
          region above.
        </p>
      )}
    </Hero>
  );
};
