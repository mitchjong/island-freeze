export default function Banner({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="wave-banner pb-52 pt-36 text-white sm:pb-56">
      <div className="wrap">
        <h1 className="text-5xl sm:text-6xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-xl font-medium sm:text-2xl">{children}</p>
      </div>
    </section>
  );
}
