"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function NavLink({ href, children }: { href: string; children: ReactNode }) {
  const active = usePathname() === href;
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`block whitespace-nowrap rounded-lg px-3 py-2 text-sm transition-colors ${
        active ? "bg-hazard text-stone-950 font-semibold" : "hover:bg-stone-800 hover:text-stone-100"
      }`}
    >
      {children}
    </Link>
  );
}
