import type { Metadata } from "next";
import Image from "next/image";
import Banner from "@/components/Banner";
import CallToAction from "@/components/CallToAction";

export const metadata: Metadata = {
  title: "About | Island Freeze",
  description: "Why we started Island Freeze in Aruba, and where the brand is going.",
};

export default function AboutPage() {
  return (
    <>
      <Banner title="About Island Freeze">A frozen cocktail brand from Aruba.</Banner>

      <section className="py-20">
        <div className="wrap max-w-3xl space-y-6 text-xl">
          <p>
            Most bars make frozen cocktails one at a time: blender, ice, measured spirits. It is slow, and no two
            drinks are the same.
          </p>
          <p>
            Island Freeze replaces that with one machine and one ready-to-pour product. We install it, supply it and
            maintain it. The bar pulls the handle and serves.
          </p>
          <p>
            We start in Aruba in 2027. The name, the look and the way of working are the same at every location, so
            the brand can grow to other islands with franchise partners.
          </p>
        </div>
      </section>

      <section className="bg-foam py-20">
        <div className="wrap">
          <Image
            src="/brand/machines.webp"
            alt="Island Freeze machines with the Wave design"
            width={2200}
            height={1430}
            className="w-full rounded-3xl"
          />
          <h2 className="mt-12 text-4xl">The Wave</h2>
          <p className="mt-4 max-w-2xl">
            Six layers that run from the sea to the sunset. You will find the same Wave on every Island Freeze
            machine and cup.
          </p>
        </div>
      </section>

      <CallToAction title="Grow with us" text="Bars in Aruba first. Franchise partners can already get in touch." />
    </>
  );
}
