"use client";

import type { ReactNode } from "react";
import { ScrollToTop } from "@/components/ScrollToTop";
import { GlobalShortcuts } from "@/components/GlobalShortcuts";

export function ClientShell({ children }: { children: ReactNode }) {
  return (
    <>
      <GlobalShortcuts />
      {children}
      <ScrollToTop />
    </>
  );
}
