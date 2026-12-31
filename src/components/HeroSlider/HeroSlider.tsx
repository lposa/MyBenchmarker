"use client";
import styles from "./HeroSlider.module.scss";
import { useState } from "react";
import { HomeHero } from "@/components/HomeHero/HomeHero";
import type { TitleSummary } from "@/lib/types";

interface IHomeHeroSliderProps {
  titles: TitleSummary[];
}

export const HeroSlider = ({ titles }: IHomeHeroSliderProps) => {
  const [index, setIndex] = useState(0);
  const title = titles.at(index);

  if (!title) return null;

  // Wraps around: after the last title comes the first one
  const move = (step: number) =>
    setIndex((index + step + titles.length) % titles.length);

  return (
    <div role="group" aria-label="Featured titles" className={styles.slider}>
      <HomeHero title={title} />
      {titles.length > 1 && (
        <div className={styles.controls}>
          <button
            type="button"
            aria-label="Previous title"
            className={styles.button}
            onClick={() => move(-1)}
          >
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M9 2 4 7l5 5" />
            </svg>
          </button>
          <p aria-live="polite" className={styles.count}>
            {index + 1} of {titles.length}
          </p>
          <button
            type="button"
            aria-label="Next title"
            className={styles.button}
            onClick={() => move(1)}
          >
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m5 2 5 5-5 5" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};
