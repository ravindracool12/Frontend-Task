export default function StatCards() {
  const stats = [
    { value: "40M+", label: "Visitors" },
    { value: "500+", label: "Stores" },
    { value: "5.6M", label: "Sq Ft" },
    { value: "200+", label: "Events" },
  ];

  return (
    <section className="py-20 bg-zinc-950">
      <div className="grid md:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {stats.map((item) => (
          <div
            key={item.label}
            className="border border-white/10 rounded-xl p-8 text-center"
          >
            <h2 className="text-5xl font-bold text-yellow-400">
              {item.value}
            </h2>
            <p>{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}