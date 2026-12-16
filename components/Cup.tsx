import Image from "next/image";

export default function Cup() {
  return (
    <section className="bg-foam py-20">
      <div className="wrap grid items-center gap-12 lg:grid-cols-2">
        <Image
          src="/brand/cup.webp"
          alt="Design of the reusable Island Freeze cup with the Wave design, clear lid and pink straw"
          width={620}
          height={1600}
          className="mx-auto h-[520px] w-auto"
        />
        <div>
          <h2 className="text-4xl">A cup guests take home</h2>
          <p className="mt-4 max-w-lg">
            Island Freeze is served in our own reusable cup with lid and straw. Guests keep it, carry it along the
            beach and bring it back for a refill.
          </p>
          <p className="mt-4 text-base text-night/75">Cup design shown. The final cup may differ.</p>
        </div>
      </div>
    </section>
  );
}
