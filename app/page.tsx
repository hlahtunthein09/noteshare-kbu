import Image from "next/image";
import Link from "next/link";
import { DesignIcon, Waves } from "@/components/design";

export default function Home() {
  return <section className="landing" aria-labelledby="landing-title">
    <Waves variant="landing" />
    <div className="landing-glow" aria-hidden="true"><Image src="/figma/landing-glow.svg" alt="" width={1280} height={224} unoptimized /></div>
    <div className="landing-center">
      <Image src="/figma/kbu-wordmark.svg" alt="KBU" width={320} height={99.55} unoptimized className="kbu-wordmark" priority />
      <h1 id="landing-title">Note-Share</h1>
      <p>Your course materials, in one place.<br />Discover shared notes and original learning resources.</p>
      <div className="landing-actions"><Link className="button" href="/auth/login"><DesignIcon name="sign-in" />Sign in</Link><Link className="button secondary" href="/library"><DesignIcon name="guest" />Browse as guest</Link></div>
    </div>
    <div className="landing-note"><p>A student-led demo for the KBU community</p><span>PDF reading</span><span>Word &amp; Excel downloads</span><span>Shared course materials</span><small>Fictional sample curriculum. Not an official university service.</small></div>
  </section>;
}
