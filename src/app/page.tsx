import { HomeHero } from "@/components/HomeHero/HomeHero";
import { TitleList } from "@/components/TitleList/TitleList";
import { sampleTitleDetails } from "@/lib/sample-data";

export default function Home() {
  return (
    <div>
      <main>
        <HomeHero title={sampleTitleDetails} />
        <TitleList />
      </main>
    </div>
  );
}
