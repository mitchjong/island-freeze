import Image from "next/image";
import Link from "next/link";
import CallToAction from "@/components/CallToAction";
import Cup from "@/components/Cup";
import Flavors from "@/components/Flavors";

const benefits = [
  ["The machine is free", "We install a fully branded machine at your location at no upfront cost, and we maintain it."],
  ["Faster service", "Pull the handle and serve. No blender, no ice, no measuring."],
  ["A strong margin", "The product is ready to pour, so your cost per drink is the same every time. We aim for about 70% gross margin for the bar."],
  ["The same drink every time", "No over-pouring and no waste, whoever is behind the bar."],
];

export default function Home() {
  return (
    <>
      <section className="wave-hero pb-64 pt-32 text-white lg:pb-40">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2">
          <div className="lg:pb-40">
            <h1 className="text-[2.75rem] leading-none sm:text-7xl lg:text-6xl xl:text-7xl">
              <span className="block">Frozen cocktails.</span> <span className="block">Built to scale.</span>
            </h1>
            <p className="mt-6 max-w-lg text-xl font-medium sm:text-2xl">
              We put the machine in your bar, supply the product and keep it running. Coming to Aruba in 2027.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link href="/partner" className="btn-gold">
                Become a partner
              </Link>
              <Link href="/system" className="btn-line">
                See how it works
              </Link>
            </div>
          </div>
          <Image
            src="/brand/machine-3.webp"
            alt="Three-flavor Island Freeze machine with the Wave design"
            width={1100}
            height={1290}
            className="mx-auto w-full max-w-[520px]"
            priority
          />
        </div>
      </section>

      <section className="py-20">
        <div className="wrap">
          <h2 className="max-w-2xl text-4xl">More frozen drinks, less work behind the bar</h2>
          <dl className="mt-10 grid gap-x-16 gap-y-10 sm:grid-cols-2">
            {benefits.map(([t, d]) => (
              <div key={t}>
                <dt className="text-2xl font-bold text-deep">{t}</dt>
                <dd className="mt-2 max-w-md">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Cup />
      <Flavors />

      <section className="pb-20">
        <div className="wrap">
          <Image
            src="/brand/machines.webp"
            alt="Two-flavor and three-flavor Island Freeze machines on a beach bar"
            width={2200}
            height={1430}
            className="w-full rounded-3xl"
          />
          <p className="mt-6 max-w-2xl text-xl">
            Two machine sizes, for beach bars, pool bars, restaurants and resorts.
          </p>
        </div>
      </section>

      <CallToAction
        title="Want Island Freeze at your bar?"
        text="Tell us about your location and we will plan a visit."
      />
    </>
  );
}
