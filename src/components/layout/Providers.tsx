"use client";

import { MotionConfig } from "framer-motion";
import { RouteTransitionProvider } from "@/components/layout/RouteTransition";
import { AmazonStoreProvider } from "@/components/store/AmazonStoreProvider";
import { ThemeProvider } from "@/components/theme/ThemeProvider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <RouteTransitionProvider>
          <AmazonStoreProvider>{children}</AmazonStoreProvider>
        </RouteTransitionProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
