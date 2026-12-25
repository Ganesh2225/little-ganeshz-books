"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import {
  defaultMarketplace,
  getMarketplaceById,
  type AmazonMarketplace,
} from "@/data/marketplaces";

const STORAGE_KEY = "lgb-amazon-store";
const STORE_EVENT = "lgb-amazon-store";

type AmazonStoreContextValue = {
  store: AmazonMarketplace;
  setStoreId: (id: string) => void;
};

const AmazonStoreContext = createContext<AmazonStoreContextValue>({
  store: defaultMarketplace,
  setStoreId: () => undefined,
});

export function useAmazonStore() {
  return useContext(AmazonStoreContext);
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(STORE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(STORE_EVENT, onStoreChange);
  };
}

function getStoreId() {
  return getMarketplaceById(window.localStorage.getItem(STORAGE_KEY) ?? defaultMarketplace.id).id;
}

function getServerStoreId() {
  return defaultMarketplace.id;
}

export function AmazonStoreProvider({ children }: { children: React.ReactNode }) {
  const storeId = useSyncExternalStore(subscribe, getStoreId, getServerStoreId);

  const setStoreId = useCallback((id: string) => {
    const next = getMarketplaceById(id);
    window.localStorage.setItem(STORAGE_KEY, next.id);
    window.dispatchEvent(new Event(STORE_EVENT));
  }, []);

  const value = useMemo(
    () => ({
      store: getMarketplaceById(storeId),
      setStoreId,
    }),
    [setStoreId, storeId],
  );

  return <AmazonStoreContext.Provider value={value}>{children}</AmazonStoreContext.Provider>;
}
