"use client";
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return <section className="empty-state"><h1>This page is unavailable</h1><p>We could not load the library data. Check your connection and try again.</p><button className="button" onClick={reset}>Try again</button></section>;
}
