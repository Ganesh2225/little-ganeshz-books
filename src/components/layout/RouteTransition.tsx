"use client";

import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";

type RouteTransitionContextValue = {
  startBookTransition: () => void;
};

const RouteTransitionContext = createContext<RouteTransitionContextValue>({
  startBookTransition: () => undefined,
});

export function useRouteTransition() {
  return useContext(RouteTransitionContext);
}

export function RouteTransitionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [fromPath, setFromPath] = useState<string | null>(null);
  const visible = fromPath !== null && fromPath === pathname;

  const startBookTransition = useCallback(() => {
    setFromPath(pathname);
  }, [pathname]);

  useEffect(() => {
    if (!visible) {
      return;
    }

    const timeout = window.setTimeout(() => {
      setFromPath(null);
    }, 4000);

    return () => window.clearTimeout(timeout);
  }, [visible]);

  const value = useMemo(() => ({ startBookTransition }), [startBookTransition]);

  return (
    <RouteTransitionContext.Provider value={value}>
      {children}
      {visible ? (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-cream/80 backdrop-blur-md"
          role="status"
          aria-live="polite"
          aria-label="Loading the next Little Ganeshz Books title"
        >
          <div className="relative flex h-28 w-28 items-center justify-center">
            <span className="logo-loader-ring absolute inset-0 rounded-full border-2 border-gold/70" />
            <span className="logo-loader-pulse absolute inset-2 rounded-full bg-gold/15" />
            <BrandLogo size={88} preload alt="Little Ganeshz Books" />
          </div>
        </div>
      ) : null}
    </RouteTransitionContext.Provider>
  );
}
