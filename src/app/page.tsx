import { VerdictBadge } from "@/components/VerdictBadge/VerdictBadge";

export default function Home() {
  return (
    <div>
      <main>
        {/* Temporary preview of all four versions */}
        <div style={{ padding: 16 }}>
          <VerdictBadge recommendation={true} />{" "}
          <VerdictBadge recommendation={false} />
        </div>
        <div style={{ padding: 16, background: "#14181b" }}>
          <VerdictBadge recommendation={true} onDark />{" "}
          <VerdictBadge recommendation={false} onDark />
        </div>
      </main>
    </div>
  );
}
