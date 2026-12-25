"use client";

import { MotionConfig } from "framer-motion";
import { RouteTransitionProvider } from "@/components/layout/RouteTransition";
import { AmazonStoreProvider } from "@/components/store/AmazonStoreProvider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <RouteTransitionProvider>
        <AmazonStoreProvider>{children}</AmazonStoreProvider>
      </RouteTransitionProvider>
    </MotionConfig>
  );
}
