"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navCta } from "@/data/navigation";

export default function FooterContactLink() {
  const pathname = usePathname();
  const href = pathname === "/" ? "#contact" : navCta.to;

  return (
    <Link href={href} className='btn btn--pill'>
      {navCta.label}
      <span aria-hidden='true'>→</span>
    </Link>
  );
}
