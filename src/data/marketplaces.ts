export type AmazonRegion = "North America" | "Europe" | "Asia-Pacific";

export type AmazonMarketplace = {
  id: string;
  country: string;
  domain: string;
  region: AmazonRegion;
};

export const amazonMarketplaces: AmazonMarketplace[] = [
  { id: "us", country: "United States", domain: "www.amazon.com", region: "North America" },
  { id: "ca", country: "Canada", domain: "www.amazon.ca", region: "North America" },
  { id: "uk", country: "United Kingdom", domain: "www.amazon.co.uk", region: "Europe" },
  { id: "de", country: "Germany", domain: "www.amazon.de", region: "Europe" },
  { id: "fr", country: "France", domain: "www.amazon.fr", region: "Europe" },
  { id: "es", country: "Spain", domain: "www.amazon.es", region: "Europe" },
  { id: "it", country: "Italy", domain: "www.amazon.it", region: "Europe" },
  { id: "nl", country: "Netherlands", domain: "www.amazon.nl", region: "Europe" },
  { id: "pl", country: "Poland", domain: "www.amazon.pl", region: "Europe" },
  { id: "se", country: "Sweden", domain: "www.amazon.se", region: "Europe" },
  { id: "au", country: "Australia", domain: "www.amazon.com.au", region: "Asia-Pacific" },
  { id: "jp", country: "Japan", domain: "www.amazon.co.jp", region: "Asia-Pacific" },
];

export const amazonRegions: AmazonRegion[] = ["North America", "Europe", "Asia-Pacific"];

export const defaultMarketplace = amazonMarketplaces[0];

export function getAmazonMarketplaceUrl(asin: string, storeIdOrDomain: string): string {
  const marketplace = amazonMarketplaces.find(
    (item) => item.id === storeIdOrDomain || item.domain === storeIdOrDomain,
  );
  const domain = marketplace?.domain ?? storeIdOrDomain;
  return `https://${domain}/dp/${asin}`;
}

export function getMarketplaceById(id: string): AmazonMarketplace {
  return amazonMarketplaces.find((marketplace) => marketplace.id === id) ?? defaultMarketplace;
}

export function getMarketplacesByRegion(region: AmazonRegion): AmazonMarketplace[] {
  return amazonMarketplaces.filter((marketplace) => marketplace.region === region);
}
