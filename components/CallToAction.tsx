import Link from "next/link";

export default function CallToAction({ title, text }: { title: string; text: string }) {
  return (
    <section className="wave-banner pb-56 pt-20 text-white">
      <div className="wrap text-center">
        <h2 className="text-4xl sm:text-5xl">{title}</h2>
        <p className="mx-auto mb-8 mt-4 max-w-xl text-xl font-medium">{text}</p>
        <Link href="/partner" className="btn-gold">
          Become a partner
        </Link>
      </div>
    </section>
  );
}
