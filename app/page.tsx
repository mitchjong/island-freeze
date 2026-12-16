import Image from "next/image";
import { CONTACT_EMAIL, FACEBOOK_URL, INSTAGRAM_URL } from "@/lib/site";

export default function ComingSoon() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-between bg-lagoon bg-[url('/brand/wave-mobile.webp')] bg-cover bg-center px-5 py-10 text-center md:bg-[url('/brand/wave.webp')]">
      <div className="flex flex-1 flex-col items-center justify-center">
        <Image src="/brand/logo-white.svg" alt="Island Freeze" width={885} height={645} priority className="h-auto w-64 sm:w-80 lg:w-[26rem]" />
        <h1 className="mt-10 text-5xl leading-none sm:text-6xl lg:text-7xl">Paradise, served frozen.</h1>
        <p className="mt-5 text-2xl font-semibold">Coming soon to Aruba</p>
      </div>
      <ul className="flex flex-wrap items-center justify-center gap-3 text-base">
        <li>
          <a href={INSTAGRAM_URL} className="btn bg-night text-white hover:bg-deep">
            Instagram
          </a>
        </li>
        <li>
          <a href={FACEBOOK_URL} className="btn bg-night text-white hover:bg-deep">
            Facebook
          </a>
        </li>
        <li>
          <a href={`mailto:${CONTACT_EMAIL}`} className="btn bg-night text-white hover:bg-deep">
            Email us
          </a>
        </li>
      </ul>
    </main>
  );
}
