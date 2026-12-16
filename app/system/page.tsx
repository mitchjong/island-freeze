import type { Metadata } from "next";
import Image from "next/image";
import Banner from "@/components/Banner";
import CallToAction from "@/components/CallToAction";
import Cup from "@/components/Cup";
import Flavors from "@/components/Flavors";

export const metadata: Metadata = {
  title: "The system | Island Freeze",
  description: "How Island Freeze works: the machine, the product, the cup and the service.",
};

const steps = [
  ["We install the machine", "A branded commercial machine at your location, at no upfront cost to you."],
  ["You order the product from us", "It arrives ready to pour. No spirits to measure and nothing to mix."],
  ["Your team pulls the handle", "Anyone on your staff can serve from day one."],
  ["Guests come back with their cup", "The reusable cup brings them back for a refill."],
];

const comparison = [
  ["Service", "Blender, ice and measuring", "Pull the handle"],
  ["Staff", "Trained bartender", "Short introduction"],
  ["Pour", "Differs per bartender", "Same product every time"],
  ["Cup", "Often single use", "Reusable, branded"],
  ["Equipment", "You buy and maintain it", "We install and maintain it"],
];

export default function SystemPage() {
  return (
    <>
      <Banner title="The system">Machine, product, cup and service from one partner.</Banner>

      <section className="py-20">
        <div className="wrap">
          <h2 className="text-4xl">How it works</h2>
          <ol className="mt-10 grid gap-x-16 gap-y-10 sm:grid-cols-2">
            {steps.map(([t, d], i) => (
              <li key={t} className="flex gap-5">
                <span className="text-5xl font-bold leading-none text-deep">{i + 1}</span>
                <div>
                  <h3 className="text-2xl">{t}</h3>
                  <p className="mt-2 max-w-md">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-foam py-20">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl">Two machine sizes</h2>
            <p className="mt-4 max-w-lg">
              Choose the two-flavor machine for a smaller bar or the three-flavor machine for a busy one. Both carry
              the Wave design with a light box on top, so guests see it from across the beach, day and night.
            </p>
          </div>
          <div className="flex items-end justify-center gap-4">
            <Image src="/brand/machine-2.webp" alt="Two-flavor machine" width={830} height={1180} className="w-[42%]" />
            <Image src="/brand/machine-3.webp" alt="Three-flavor machine" width={1100} height={1290} className="w-[54%]" />
          </div>
        </div>
      </section>

      <Flavors />
      <Cup />

      <section className="py-20">
        <div className="wrap">
          <h2 className="text-4xl">Compared with a blender</h2>
          <div className="mt-10">
            <table className="w-full text-left align-top text-base sm:text-lg">
              <thead>
                <tr className="border-b-2 border-night">
                  <th className="py-4 pr-4 sm:pr-6"><span className="sr-only">Topic</span></th>
                  <th className="py-4 pr-4 sm:pr-6 font-medium">Blender</th>
                  <th className="py-4 font-bold text-deep">Island Freeze</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map(([a, b, c]) => (
                  <tr key={a} className="border-b border-night/15">
                    <th scope="row" className="py-4 pr-4 sm:pr-6 font-medium">{a}</th>
                    <td className="py-4 pr-4 sm:pr-6">{b}</td>
                    <td className="py-4 font-bold">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CallToAction title="See it at your own bar" text="Tell us about your location and we will plan a visit." />
    </>
  );
}
