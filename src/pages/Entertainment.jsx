import FloatingNav from "../components/FloatingNav";

export default function Entertainment() {
  return (
    <>
      <FloatingNav />

      <section className="h-[80vh] flex items-center justify-center">
        <div className="text-center">
          <p className="uppercase text-yellow-400 tracking-[10px]">
            Entertainment
          </p>

          <h1 className="text-7xl font-bold">
            A Destination Experience
          </h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto py-24">
        <div className="grid md:grid-cols-2 gap-10">
          {[
            "Indoor Theme Park",
            "Aquarium",
            "Concert Arena",
            "Cinema"
          ].map((item) => (
            <div
              key={item}
              className="p-10 border border-white/10 rounded-xl"
            >
              <h2 className="text-3xl font-bold">
                {item}
              </h2>

              <p className="mt-4 text-zinc-400">
                Attraction driving millions of
                annual visits and engagement.
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}