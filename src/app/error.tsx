"use client";

export default function Error({ retry }: { retry: () => void }) {
  return (
    <main style={{ padding: "160px 24px" }}>
      <h1>Something went wrong</h1>
      <p>We couldn&apos;t load this page. Please try again in a moment.</p>
      <button type="button" onClick={() => retry()}>
        Try again
      </button>
    </main>
  );
}
