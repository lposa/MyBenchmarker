"use client";
import styles from "./TitleList.module.scss";
import { Heading } from "@/elements/Heading/Heading";
import { Paragraph } from "@/elements/Paragraph/Paragraph";
import { SegmentedButtons } from "@/components/SegmentedButtons/SegmentedButtons";
import { useState } from "react";
import { TitleCard } from "@/components/TitleCard/TitleCard";
import { TitleSummary } from "@/lib/types";

const TITLE_LIST_FILTER_OPTIONS = [
  {
    name: "All",
    value: "all",
  },
  {
    name: "Movies",
    value: "movie",
  },
  {
    name: "TV shows",
    value: "tv",
  },
];

export const TitleList = ({ titles }: { titles: TitleSummary[] }) => {
  const [selectedFilter, setSelectedFilter] = useState<string>(
    TITLE_LIST_FILTER_OPTIONS[0].value,
  );

  const filteredTitles =
    selectedFilter !== TITLE_LIST_FILTER_OPTIONS[0].value
      ? titles.filter((title) => title.mediaType === selectedFilter)
      : titles;

  // With two cards per row, an odd number leaves the last card alone in its row
  const hasLoneCard = filteredTitles.length % 2 === 1;

  return (
    <div className={styles.titleList}>
      <div className={styles.titleListHeader}>
        <div className={styles.titleListHeaderText}>
          <Heading as="h1" size="lg">
            What your Benchmark thinks
          </Heading>
          <Paragraph>
            Reviews from the three reviewers whose taste is closest to yours. No
            scores, just what they thought and whether they&#39;d recommend it.
          </Paragraph>
        </div>
        <SegmentedButtons
          label="Filter titles"
          options={TITLE_LIST_FILTER_OPTIONS}
          value={selectedFilter}
          onChange={setSelectedFilter}
        />
      </div>
      <div className={styles.titleListGrid}>
        {filteredTitles.map((title, index) => (
          <TitleCard
            key={`${title.mediaType}-${title.id}`}
            title={title}
            wide={hasLoneCard && index === filteredTitles.length - 1}
          />
        ))}
      </div>
    </div>
  );
};
