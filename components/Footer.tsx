import Link from "next/link";
import Image from "next/image";
import { CONTACT_EMAIL, NAV } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-night text-white">
      <div className="wrap grid gap-10 py-14 md:grid-cols-3">
        <Image src="/brand/logo-white.svg" alt="Island Freeze" width={150} height={109} />
        <ul className="space-y-2">
          {NAV.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="hover:text-gold">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div>
          <p>Aruba</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="break-words underline hover:text-gold">
            {CONTACT_EMAIL}
          </a>
        </div>
      </div>
      <div className="wrap border-t border-white/20 py-6 text-base text-white/80">
        <p>
          &copy; {new Date().getFullYear()} Island Freeze. Island Freeze™, its logo and the Wave design are
          brand assets of Island Freeze and may not be used without written permission. Contains alcohol, 18+ only.
        </p>
      </div>
    </footer>
  );
}
