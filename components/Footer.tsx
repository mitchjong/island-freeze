import Link from "next/link";
import Image from "next/image";
import { CONTACT_EMAIL, INSTAGRAM, INSTAGRAM_URL, NAV } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-night text-white">
      <div className="wrap grid gap-10 py-14 md:grid-cols-3">
        <Image src="/brand/logo-white.svg" alt="Island Freeze" width={150} height={109} />
        <ul className="space-y-2">
          {[...NAV, { href: "/bars", label: "For bars" }].map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="hover:text-gold">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="space-y-2">
          <li>
            <a href={INSTAGRAM_URL} className="underline hover:text-gold">
              Instagram: @{INSTAGRAM}
            </a>
          </li>
          <li>
            <a href={`mailto:${CONTACT_EMAIL}`} className="break-words underline hover:text-gold">
              {CONTACT_EMAIL}
            </a>
          </li>
        </ul>
      </div>
      <div className="wrap">
        <p className="border-t border-white/20 py-6 text-base text-white/80">
          &copy; {new Date().getFullYear()} Island Freeze. Island Freeze™, its logo and the Wave design may not be used
          without written permission. Contains alcohol, 18+ only. Enjoy responsibly.
        </p>
      </div>
    </footer>
  );
}
