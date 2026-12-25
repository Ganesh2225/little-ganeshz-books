"use client";

import { MotionConfig } from "framer-motion";
import { RouteTransitionProvider } from "@/components/layout/RouteTransition";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <RouteTransitionProvider>{children}</RouteTransitionProvider>
    </MotionConfig>
  );
}
