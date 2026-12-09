"use client";

import { usePathname, useRouter } from "next/navigation";
import { DesignIcon } from "./design";

export function BackButton() {
  const pathname = usePathname();
  const router = useRouter();
  if (pathname === "/") return null;
  return <div className="page-back"><button type="button" className="button secondary compact" onClick={() => {
    if (window.history.length > 1) router.back();
    else router.push(pathname === "/library" ? "/" : "/library");
  }}><DesignIcon name="back" />Back</button></div>;
}
