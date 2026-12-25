import { business } from "@/data/business";

// The home page. In the course you add a menu, an order form and more, with Kiro.
export default function Home() {
  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-orange-700">{business.area}</p>
      <h1 className="mt-2 text-4xl font-bold">{business.name}</h1>
      <p className="mt-4 text-lg text-stone-700">{business.tagline}</p>

      <section className="mt-10 rounded-lg border border-stone-200 bg-white p-6">
        <h2 className="text-xl font-semibold">Opening hours</h2>
        <p className="mt-2 text-stone-700">
          Monday to Saturday, {business.hours.opensAt}:00 to {business.hours.closesAt}:00. Closed on Sunday.
        </p>
      </section>

      <section className="mt-6 rounded-lg border border-dashed border-stone-300 p-6 text-stone-600">
        <h2 className="text-xl font-semibold text-stone-900">Menu</h2>
        <p className="mt-2">Coming soon.</p>
      </section>
    </main>
  );
}
