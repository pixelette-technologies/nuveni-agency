"use client";

import { useEffect, useState } from "react";
import { MOTION_PAUSE_EVENT, readMotionPaused } from "@/lib/motionPause";

/** True when homepage motion may run: mounted, reduced motion is off, and the
 *  site pause control is not holding animations. */
export function useSiteMotion(): boolean {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setAllowed(!query.matches && !readMotionPaused());
    sync();
    query.addEventListener("change", sync);
    window.addEventListener(MOTION_PAUSE_EVENT, sync);
    return () => {
      query.removeEventListener("change", sync);
      window.removeEventListener(MOTION_PAUSE_EVENT, sync);
    };
  }, []);

  return allowed;
}
