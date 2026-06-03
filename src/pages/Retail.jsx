import FloatingNav from "../components/FloatingNav";
import StorySection from "../components/StorySection";

export default function Retail() {
  return (
    <>
      <FloatingNav />

      <section className="relative h-[80vh] flex items-center justify-center bg-black">
        <img
          src="/images/retail-hero.jpg"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
          alt=""
        />

        <div className="relative z-10 text-center">
          <p className="uppercase tracking-[8px] text-yellow-400">
            Retail
          </p>

          <h1 className="text-7xl font-bold">
            Home To Global Brands
          </h1>
        </div>
      </section>

      <StorySection
        title="500+ Retail Experiences"
        image="/images/retail-1.jpg"
        description="Luxury boutiques, flagship stores,
        emerging brands and immersive shopping experiences
        driving millions of annual visits."
      />

      <section className="py-20 bg-zinc-950">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-6">
          {[
            "Apple",
            "Nike",
            "Louis Vuitton",
            "Rolex"
          ].map((brand) => (
            <div
              key={brand}
              className="p-8 rounded-xl border border-white/10"
            >
              <h3 className="text-2xl font-bold">{brand}</h3>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}