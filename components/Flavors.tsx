export default function Flavors() {
  return (
    <section className="py-20">
      <div className="wrap">
        <h2 className="text-4xl">Our first two flavors</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-3xl bg-mint p-10">
            <h3 className="text-3xl">Margarita</h3>
            <p className="mt-2">The classic: lime, bright and fresh.</p>
          </div>
          <div className="rounded-3xl bg-gold p-10">
            <h3 className="text-3xl">Mango Margarita</h3>
            <p className="mt-2">Sweet mango with a margarita finish.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
