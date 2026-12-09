import Link from "next/link";
export default function NotFound() { return <section className="empty-state"><h1>Document or page not found</h1><p>It may have been removed or is no longer published.</p><Link className="button" href="/library">Back to library</Link></section>; }
