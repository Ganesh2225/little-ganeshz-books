"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/cn";

const BLUR_DATA_URL =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="20" viewBox="0 0 16 20"><rect width="16" height="20" fill="#FFFBF0"/><rect width="16" height="20" fill="#F59E0B" opacity="0.16"/></svg>`,
  );

type SmoothImageProps = Omit<ImageProps, "placeholder" | "blurDataURL"> & {
  wrapperClassName?: string;
  priority?: boolean;
};

export function SmoothImage({
  className,
  wrapperClassName,
  priority = false,
  onLoad,
  alt,
  quality = 80,
  preload,
  fetchPriority,
  loading,
  ...props
}: SmoothImageProps) {
  const reducedMotion = usePrefersReducedMotion();
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);
  const eager = priority || preload === true;

  useEffect(() => {
    const image = imgRef.current;
    if (image?.complete && image.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [props.src]);

  return (
    <span className={cn("relative block overflow-hidden", wrapperClassName)}>
      <span
        aria-hidden="true"
        className={cn(
          "image-shimmer pointer-events-none absolute inset-0 transition-opacity duration-500",
          loaded ? "opacity-0" : "opacity-100",
        )}
      />
      <Image
        {...props}
        alt={alt}
        ref={imgRef}
        quality={quality}
        placeholder="blur"
        blurDataURL={BLUR_DATA_URL}
        preload={eager}
        fetchPriority={eager ? "high" : fetchPriority}
        loading={eager ? "eager" : (loading ?? "lazy")}
        onLoad={(event) => {
          setLoaded(true);
          onLoad?.(event);
        }}
        onError={() => setLoaded(true)}
        className={cn(
          "relative z-10 ease-out",
          reducedMotion
            ? "transition-none"
            : "transition-[opacity,transform] duration-500",
          loaded
            ? "scale-100 opacity-100"
            : reducedMotion
              ? "opacity-0"
              : "scale-[1.015] opacity-0",
          className,
        )}
      />
    </span>
  );
}
