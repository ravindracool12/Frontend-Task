import FloatingNav from "../components/FloatingNav";

export default function Dining() {
  return (
    <>
      <FloatingNav />

      <section className="h-[80vh] flex items-center justify-center">
        <div className="text-center">
          <p className="uppercase text-yellow-400 tracking-[10px]">
            Dining & Lifestyle
          </p>

          <h1 className="text-7xl font-bold">
            More Than Shopping
          </h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto py-24">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            "Fine Dining",
            "Celebrity Chefs",
            "Food Hall"
          ].map((item) => (
            <div
              key={item}
              className="rounded-xl overflow-hidden bg-zinc-900"
            >
              <div className="h-64 bg-zinc-800" />

              <div className="p-6">
                <h2 className="text-2xl font-bold">
                  {item}
                </h2>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}