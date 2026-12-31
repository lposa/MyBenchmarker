import { TitleList } from "@/components/TitleList/TitleList";
import { dhobyService } from "@/lib/services/dhoby";
import type { MediaType, TitleSummary } from "@/lib/types";
import { Suspense } from "react";
import { HeroSlider } from "@/components/HeroSlider/HeroSlider";

const HERO_TITLES_PER_TYPE = 2;

// The newest released titles of one type that have a photo for the hero
function pickHeroTitles(titles: TitleSummary[], mediaType: MediaType) {
  const today = new Date().toISOString().slice(0, 10); // Like "2026-12-31"

  return titles
    .filter(
      ({ mediaType: type, backdropUrl, releaseDate }) =>
        type === mediaType &&
        backdropUrl &&
        releaseDate &&
        releaseDate <= today,
    )
    .sort((a, b) => b.releaseDate!.localeCompare(a.releaseDate!))
    .slice(0, HERO_TITLES_PER_TYPE);
}

async function Titles() {
  const { results } = await dhobyService.getAllMedia();
  const heroTitles = [
    ...pickHeroTitles(results, "movie"),
    ...pickHeroTitles(results, "tv"),
  ];

  return (
    <>
      <HeroSlider titles={heroTitles} />
      <TitleList titles={results} />
    </>
  );
}

export default function Home() {
  return (
    <div>
      <main>
        <Suspense fallback={<p>Loading titles…</p>}>
          <Titles />
        </Suspense>
      </main>
    </div>
  );
}
