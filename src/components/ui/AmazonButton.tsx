import { cn } from "@/lib/cn";

type AmazonButtonProps = {
  href: string;
  children?: React.ReactNode;
  className?: string;
  variant?: "solid" | "ghost";
};

export function AmazonButton({
  href,
  children = "Buy on Amazon US",
  className,
  variant = "solid",
}: AmazonButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-bold tracking-wide transition focus-visible:outline-amber",
        variant === "solid"
          ? "bg-navy text-white hover:bg-navy-deep"
          : "border border-navy/20 bg-white text-navy hover:border-navy/40",
        className,
      )}
    >
      {children}
    </a>
  );
}
