"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { sendUmamiPageview } from "@/lib/analytics";

export default function UmamiTracker() {
  const pathname = usePathname();
  const first = useRef(true);

  useEffect(() => {
    if (!pathname) return;
    sendUmamiPageview(pathname, first.current);
    first.current = false;
  }, [pathname]);

  return null;
}
