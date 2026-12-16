"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { NAV } from "@/lib/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <nav className="fixed top-0 z-50 w-full bg-white shadow-sm">
      <div className="wrap flex h-20 items-center justify-between">
        <Link href="/" onClick={close}>
          <Image src="/brand/logo-blue.svg" alt="Island Freeze" width={88} height={64} priority />
        </Link>

        <div className="hidden items-center gap-8 text-base font-medium md:flex">
          {NAV.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-deep">
              {l.label}
            </Link>
          ))}
          <Link href="/bars" className="rounded-full bg-deep px-6 py-2.5 font-bold text-white hover:bg-night">
            For bars
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="p-3 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <svg className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" viewBox="0 0 24 24">
            <path d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {open && (
        <div className="flex flex-col border-t border-night/10 px-5 pb-5 font-medium md:hidden">
          {NAV.map((l) => (
            <Link key={l.href} href={l.href} onClick={close} className="py-3">
              {l.label}
            </Link>
          ))}
          <Link href="/bars" onClick={close} className="mt-2 rounded-full bg-deep px-6 py-3 text-center font-bold text-white">
            For bars
          </Link>
        </div>
      )}
    </nav>
  );
}
