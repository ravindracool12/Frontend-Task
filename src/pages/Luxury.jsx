import FloatingNav from "../components/FloatingNav";

export default function Luxury() {
  return (
    <>
      <FloatingNav />

      <section className="min-h-screen bg-black text-white flex items-center">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-yellow-400 uppercase tracking-[10px]">
            Luxury District
          </p>

          <h1 className="text-8xl font-bold mt-6">
            Luxury Chooses Presence.
          </h1>

          <p className="max-w-3xl mt-8 text-xl text-zinc-300">
            Premium retail experiences designed for
            affluent consumers seeking exclusivity,
            craftsmanship and elevated service.
          </p>
        </div>
      </section>

      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">
          {[
            "Louis Vuitton",
            "Gucci",
            "Hermès"
          ].map((brand) => (
            <div
              key={brand}
              className="border border-white/10 rounded-xl p-10"
            >
              <h2 className="text-3xl font-bold">{brand}</h2>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}