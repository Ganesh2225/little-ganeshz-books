"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRouteTransition } from "@/components/layout/RouteTransition";
import { cn } from "@/lib/cn";

type BookNavLinkProps = {
  href: string;
  className?: string;
  children: React.ReactNode;
};

export function BookNavLink({ href, className, children }: BookNavLinkProps) {
  const pathname = usePathname();
  const { startBookTransition } = useRouteTransition();

  return (
    <Link
      href={href}
      className={cn(className)}
      onClick={() => {
        if (pathname.startsWith("/books/") && href !== pathname) {
          startBookTransition();
        }
      }}
    >
      {children}
    </Link>
  );
}
