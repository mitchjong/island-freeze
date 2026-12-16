import Image from "next/image";
import Link from "next/link";
import Scene from "@/components/Scene";
import { INSTAGRAM, INSTAGRAM_URL } from "@/lib/site";

export default function Home() {
  return (
    <div className="pt-20">
      <Scene name="beach" alt="Island Freeze machine and two cups on a beach bar" priority>
        <h1 className="text-5xl leading-none sm:text-6xl xl:text-8xl">Paradise, served frozen.</h1>
        <p className="mb-8 mt-5 max-w-md text-xl font-medium xl:text-2xl">
          Frozen cocktails in a cup you keep. Coming to Aruba in 2027.
        </p>
        <a href={INSTAGRAM_URL} className="btn-gold">
          Follow us on Instagram
        </a>
      </Scene>

      <section id="drinks" className="scroll-mt-20 py-24">
        <div className="wrap">
          <h2 className="text-4xl sm:text-5xl">Two to start with</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <div className="rounded-3xl bg-mint p-8 sm:p-12">
              <h3 className="text-4xl sm:text-5xl">Margarita</h3>
              <p className="mt-3 text-xl">Lime, bright and ice cold.</p>
            </div>
            <div className="rounded-3xl bg-gold p-8 sm:p-12">
              <h3 className="text-4xl sm:text-5xl">Mango Margarita</h3>
              <p className="mt-3 text-xl">Sweet mango with a margarita finish.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="cup" className="scroll-mt-20 bg-foam py-24">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <Image src="/brand/cups.webp" alt="Two Island Freeze cups with lid and straw" width={690} height={798} className="mx-auto w-full max-w-md" />
          <div>
            <h2 className="text-4xl sm:text-5xl">Sip it. Refill it. Take it home.</h2>
            <p className="mt-5 max-w-lg text-xl">
              Your drink comes in a 16 oz double-wall cup that helps keep it cold in the sun. Bring it back for a
              refill, and pack it in your suitcase when you leave.
            </p>
            <p className="mt-4 text-base text-night/75">Cup design shown. The final cup may differ.</p>
          </div>
        </div>
      </section>

      <Scene name="night" alt="Island Freeze machine glowing in a bar at night">
        <h2 className="text-4xl leading-none sm:text-5xl xl:text-7xl">From the first sunbed to the last song.</h2>
        <p className="mt-5 max-w-md text-xl font-medium xl:text-2xl">Look for the glowing Wave on the bar.</p>
      </Scene>

      <section id="find-us" className="scroll-mt-20 py-24">
        <div className="wrap grid gap-14 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl sm:text-5xl">Where to find us</h2>
            <p className="mt-5 max-w-md text-xl">
              Our first bars in Aruba open the tap in 2027. We will list every location here.
            </p>
          </div>
          <div>
            <h2 className="text-4xl sm:text-5xl">Show us your Freeze</h2>
            <p className="mb-7 mt-5 max-w-md text-xl">
              Tag <b>@{INSTAGRAM}</b> and you may see your photo here.
            </p>
            <a href={INSTAGRAM_URL} className="btn-deep">
              Open Instagram
            </a>
          </div>
        </div>
      </section>

      <section className="bg-mint py-14">
        <div className="wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <h2 className="text-3xl sm:text-4xl">Do you own a bar in Aruba?</h2>
          <Link href="/bars" className="btn bg-night text-white hover:bg-deep">
            See how it works for bars
          </Link>
        </div>
      </section>
    </div>
  );
}
