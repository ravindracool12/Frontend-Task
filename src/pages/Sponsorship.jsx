import FloatingNav from "../components/FloatingNav";

export default function Sponsorship() {
  return (
    <>
      <FloatingNav />

      <section className="h-[80vh] flex items-center justify-center">
        <div className="text-center">
          <p className="uppercase text-yellow-400 tracking-[10px]">
            Sponsorship
          </p>

          <h1 className="text-7xl font-bold">
            Partner With A Global Audience
          </h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto py-24">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            "Gold Partner",
            "Platinum Partner",
            "Title Sponsor"
          ].map((tier) => (
            <div
              key={tier}
              className="border border-white/10 rounded-xl p-10"
            >
              <h2 className="text-3xl font-bold">
                {tier}
              </h2>

              <ul className="mt-6 space-y-3 text-zinc-300">
                <li>Audience Reach</li>
                <li>Premium Placement</li>
                <li>Brand Activations</li>
                <li>Event Integration</li>
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}