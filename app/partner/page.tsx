import type { Metadata } from "next";
import Banner from "@/components/Banner";
import PartnerForm from "@/components/PartnerForm";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Partner with us | Island Freeze",
  description: "Bring Island Freeze to your bar, restaurant or resort, or ask about a franchise.",
};

const faqs = [
  ["Is the machine really free?", "Yes. We install and maintain the machine at no upfront cost. You buy the product from us and earn on every drink."],
  ["What do I order?", "The ready-to-pour product for the machine, and the Island Freeze cups."],
  ["Which flavors are there?", "We start with Margarita and Mango Margarita."],
  ["What margin can I expect?", "We aim for about 70% gross margin for the bar. The result depends on your selling price and volume."],
  ["Can I open Island Freeze on another island?", "We are preparing a franchise model. Send us a message and we will contact you when it is ready."],
];

export default function PartnerPage() {
  return (
    <>
      <Banner title="Partner with us">For bars, restaurants and resorts in Aruba, and future franchise partners.</Banner>
      <section className="py-20">
        <div className="wrap grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className="mb-8 text-4xl">Tell us about your location</h2>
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
            <p className="mt-8">
              Or email us at{" "}
              <a className="break-words font-medium text-deep underline" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
