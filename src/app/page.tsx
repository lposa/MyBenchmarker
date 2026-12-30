import { ButtonLink } from "@/components/ButtonLink/ButtonLink";
import { VerdictBadge } from "@/components/VerdictBadge/VerdictBadge";

const WATCH_URL = "https://www.themoviedb.org/movie/677179/watch?locale=US";

export default function Home() {
  return (
    <div>
      <main>
        {/* Temporary preview of VerdictBadge and ButtonLink */}
        <div style={{ padding: 16 }}>
          <VerdictBadge recommendation={true} />{" "}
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
      </main>
    </div>
  );
}
