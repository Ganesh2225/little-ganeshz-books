"use client";

import { AmazonButton } from "@/components/ui/AmazonButton";
import { useAmazonStore } from "@/components/store/AmazonStoreProvider";
import { getAmazonMarketplaceUrl } from "@/data/marketplaces";

type AmazonBuyButtonProps = {
  asin: string;
  title?: string;
  className?: string;
};

export function AmazonBuyButton({ asin, title, className }: AmazonBuyButtonProps) {
  const { store } = useAmazonStore();
  const href = getAmazonMarketplaceUrl(asin, store.domain);
  const label = title
    ? `Buy ${title} on Amazon ${store.country}`
    : `Buy on Amazon ${store.country}`;

  return (
    <AmazonButton href={href} className={className}>
      {label}
    </AmazonButton>
  );
}
