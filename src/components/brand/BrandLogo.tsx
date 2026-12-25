import { SmoothImage } from "@/components/ui/SmoothImage";
import { cn } from "@/lib/cn";

type BrandLogoProps = {
  size?: number;
  className?: string;
  preload?: boolean;
  alt?: string;
};

export function BrandLogo({
  size = 56,
  className,
  preload = false,
  alt = "Little Ganeshz Books emblem",
}: BrandLogoProps) {
  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-cream shadow-[0_8px_24px_rgba(30,58,95,0.12)] ring-2 ring-gold/70",
        className,
      )}
      style={{ width: size, height: size }}
    >
      <SmoothImage
        src="/images/logo.webp"
        alt={alt}
        width={size}
        height={size}
        priority={preload}
        sizes={`${size}px`}
        wrapperClassName="h-full w-full"
        className="h-full w-full object-cover"
      />
    </span>
  );
}
