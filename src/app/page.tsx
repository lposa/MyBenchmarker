"use client";
import { ButtonLink } from "@/components/ButtonLink/ButtonLink";
import { VerdictBadge } from "@/components/VerdictBadge/VerdictBadge";
import { SegmentedButtons } from "@/components/SegmentedButtons/SegmentedButtons";
import { useState } from "react";
import { TitleCard } from "@/components/TitleCard/TitleCard";
import { sampleTitles } from "@/lib/sample-data";

const WATCH_URL = "https://www.themoviedb.org/movie/677179/watch?locale=US";

const FILTER_OPTIONS = [
  { name: "All", value: "all" },
  { name: "Movies", value: "movies" },
  { name: "TV shows", value: "tv" },
];

export default function Home() {
  const [segmentButtonValue, setSegmentButtonValue] = useState<string>("all");

  return (
    <div>
      <main>
        {/* Temporary preview of the components */}
        <div style={{ padding: 16 }}>
          <VerdictBadge recommendation={true} />
          <VerdictBadge recommendation={false} />
        </div>
        <div style={{ padding: 16 }}>
          <ButtonLink href={WATCH_URL} variant="secondary">
            Where to watch
          </ButtonLink>
        </div>
        <div style={{ padding: 16, background: "#14181b" }}>
          <VerdictBadge recommendation={true} onDark />{" "}
          <VerdictBadge recommendation={false} onDark />
        </div>
        <div style={{ padding: 16, background: "#14181b", color: "#ffffff" }}>
          <ButtonLink href={WATCH_URL}>Where to watch</ButtonLink>{" "}
          <ButtonLink href={WATCH_URL} variant="secondary">
            Where to watch
          </ButtonLink>
        </div>
        <div style={{ padding: 16 }}>
          <SegmentedButtons
            label="Filter titles"
            options={FILTER_OPTIONS}
            value={segmentButtonValue}
            onChange={setSegmentButtonValue}
          />
        </div>
        <div style={{ padding: 16, background: "#14181b" }}>
          <SegmentedButtons
            label="Filter titles, on dark"
            options={FILTER_OPTIONS}
            value={segmentButtonValue}
            onChange={setSegmentButtonValue}
            onDark
          />
        </div>

        <TitleCard title={sampleTitles.slice(0, -1)} />
        <TitleCard title={sampleTitles.slice(-1)} wide />
      </main>
    </div>
  );
}
