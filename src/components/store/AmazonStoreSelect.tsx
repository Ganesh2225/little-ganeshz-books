"use client";

import { amazonMarketplaces } from "@/data/marketplaces";
import { useAmazonStore } from "@/components/store/AmazonStoreProvider";

type AmazonStoreSelectProps = {
  id: string;
};

export function AmazonStoreSelect({ id }: AmazonStoreSelectProps) {
  const { store, setStoreId } = useAmazonStore();

  return (
    <label className="flex min-w-[14rem] flex-col gap-2 text-sm font-bold text-navy" htmlFor={id}>
      Amazon store
      <select
        id={id}
        value={store.id}
        onChange={(event) => setStoreId(event.target.value)}
        className="rounded-2xl border border-navy/15 bg-white px-4 py-3 text-sm font-semibold text-navy"
      >
        {amazonMarketplaces.map((marketplace) => (
          <option key={marketplace.id} value={marketplace.id}>
            {marketplace.country}
          </option>
        ))}
      </select>
    </label>
  );
}
