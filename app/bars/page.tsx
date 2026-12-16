import type { Metadata } from "next";
import Image from "next/image";
import PartnerForm from "@/components/PartnerForm";

export const metadata: Metadata = {
  title: "For bars | Island Freeze",
  description: "A frozen cocktail machine for your bar in Aruba, at no upfront cost.",
};

const left = [
  ["Light box", "Your sign on the bar, visible day and night."],
  ["Two flavors", "Margarita and Mango Margarita, ready at the same time."],
];
const right = [
  ["One handle per flavor", "Pull and serve. No blender, ice or measuring."],
  ["About 59 cm wide", "Made to stand on the bar counter."],
];
const roles = [
  ["Installs the machine", "Gives it a spot on the counter"],
  ["Supplies the product and cups", "Orders when stock is low"],
  ["Maintains the machine", "Pulls the handle and serves"],
];
const faqs = [
  ["Is the machine really free?", "Yes. We install and maintain it at no upfront cost. You buy the product from us and earn on every drink."],
  ["What margin can I expect?", "We aim for about 70% gross margin for the bar. The result depends on your selling price and volume."],
  ["What about the cups?", "You order the Island Freeze cups from us together with the product."],
  ["Can I start Island Freeze on another island?", "We are preparing a franchise model. Send us a message and we will contact you when it is ready."],
];

function Labels({ items, className = "" }: { items: string[][]; className?: string }) {
  return (
    <dl className={`grid gap-8 lg:gap-24 ${className}`}>
      {items.map(([t, d]) => (
        <div key={t} className="border-t-4 border-mint pt-3">
          <dt className="text-2xl font-bold text-deep">{t}</dt>
          <dd>{d}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function BarsPage() {
  return (
    <div className="pt-20">
      <section className="px-5 pb-8 pt-16 text-center">
        <h1 className="mx-auto max-w-4xl text-5xl leading-none sm:text-6xl xl:text-7xl">
          The frozen cocktail machine for your bar
        </h1>
        <p className="mb-8 mt-6 text-xl sm:text-2xl">Two flavors. No upfront cost. Coming to Aruba in 2027.</p>
        <a href="#contact" className="btn-deep">
          Ask for a machine
        </a>
      </section>

      <section className="pb-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_minmax(0,520px)_1fr]">
          <Labels items={left} className="order-2 lg:order-1 lg:text-right" />
          <Image src="/brand/machine-2.webp" alt="Two-flavor Island Freeze machine" width={805} height={1133} priority className="order-1 mx-auto w-full max-w-sm lg:order-2 lg:max-w-none" />
          <Labels items={right} className="order-3" />
        </div>
      </section>

      <section className="bg-foam py-24">
        <div className="wrap max-w-5xl">
          <h2 className="text-4xl sm:text-5xl">What we do, what you do</h2>
          <table className="mt-8 w-full table-fixed text-left sm:text-xl">
            <thead className="text-deep">
              <tr className="border-b border-night/25">
                <th className="py-4 pr-4">Island Freeze</th>
                <th className="py-4">Your bar</th>
              </tr>
            </thead>
            <tbody>
              {roles.map(([a, b]) => (
                <tr key={a} className="border-b border-night/25">
                  <td className="py-4 pr-4">{a}</td>
                  <td className="py-4">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="py-24">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl sm:text-5xl">A cup that brings guests back</h2>
            <p className="mt-5 max-w-lg text-xl">
              Guests keep the 16 oz cup, return for a refill and carry your drink along the beach.
            </p>
            <h2 className="mt-14 text-4xl sm:text-5xl">A busier bar?</h2>
            <p className="mt-5 max-w-lg text-xl">There is also a three-flavor machine for high volume.</p>
          </div>
          <div className="flex items-end justify-center gap-6">
            <Image src="/brand/cups.webp" alt="Two Island Freeze cups" width={690} height={798} className="w-[38%]" />
            <Image src="/brand/machine-3.webp" alt="Three-flavor Island Freeze machine" width={1016} height={1181} className="w-[56%]" />
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-20 bg-foam py-24">
        <div className="wrap grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className="mb-8 text-4xl">Ask for a machine</h2>
            <PartnerForm />
          </div>
          <div>
            <h2 className="mb-8 text-4xl">Questions</h2>
            <dl className="space-y-7">
              {faqs.map(([q, a]) => (
                <div key={q}>
                  <dt className="text-xl font-bold">{q}</dt>
                  <dd className="mt-1">{a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}
