import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";

const icons = {
  book: 16, "auth-book": 16, "auth-document": 16, "auth-reading": 16, member: 14,
  major: 24, "major-card": 32, document: 20, year: 14, semester: 14, download: 16,
  view: 16, arrow: 16, back: 16, "sign-in": 16, guest: 16,
  email: 16, user: 16, "student-id": 16, lock: 16, eye: 16,
  "faculty-technology": 32, "faculty-thai": 32, "faculty-hospitality": 32,
  "faculty-engineering": 32, "faculty-language": 32, "faculty-aviation": 32,
  "faculty-management": 32,
} as const;

/** Source SVG dimensions are preserved; wrappers provide the design's spacing. */
export function DesignIcon({ name }: { name: keyof typeof icons }) {
  return <Image src={`/figma/${name}.svg`} alt="" width={icons[name]} height={icons[name]} unoptimized className="design-icon" />;
}

export function Brand({ auth = false }: { auth?: boolean }) {
  return <Link href="/" className="brand" aria-label="NoteShare KBU home">
    <span className="brand-symbol"><DesignIcon name={auth ? "auth-book" : "book"} /></span>
    <span>NoteShare <small>KBU</small></span>
  </Link>;
}

export function Waves({ variant = "banner" }: { variant?: "banner" | "profile" | "auth" | "landing" | "home" }) {
  const sizes = variant === "landing" ? [[1351.11, 163.434], [1351.11, 108.165], [1352.07, 66.5981]]
    : variant === "home" ? [[1422.4, 52.5757], [1422.36, 52.2651], [1422.22, 73.3333]]
    : variant === "auth" ? [[670.95, 157.884], [670.95, 93.0365]]
    : variant === "profile" ? [[1386.92, 57.7542], [1386.86, 54.8457]] : [[1386.93, 60.5266], [1386.87, 57.4874]];
  return <div className={`waves waves-${variant}`} aria-hidden="true">{sizes.map(([width, height], index) =>
    <Image key={index} src={`/figma/${variant}-wave-${index + 1}.svg`} alt="" width={width} height={height} unoptimized className={`wave wave-${index + 1}`} />
  )}</div>;
}

export function PageBanner({ title, description, children, profile = false, major = false, home = false }: { title: string; description: string; children?: ReactNode; profile?: boolean; major?: boolean; home?: boolean }) {
  return <section className={`page-banner${home ? " home-banner" : ""}`}><Waves variant={home ? "home" : profile ? "profile" : "banner"} /><div className="banner-content">{children}<div className="banner-heading">{major && <span className="banner-icon"><DesignIcon name="major" /></span>}<div><h1>{title}</h1><p>{description}</p></div></div></div></section>;
}
