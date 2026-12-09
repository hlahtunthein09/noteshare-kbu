"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Hidden Activity pages must never determine the active page's chrome. */
export function SiteFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const fullscreen = ["/", "/auth/login", "/auth/sign-up", "/complete-profile"].includes(pathname);
  return <div className={`site-shell${fullscreen ? " fullscreen-shell" : ""}`}>{children}</div>;
}
