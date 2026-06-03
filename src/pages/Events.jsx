import FloatingNav from "../components/FloatingNav";

export default function Events() {
  return (
    <>
      <FloatingNav />

      <section className="h-[80vh] flex items-center justify-center">
        <div className="text-center">
          <p className="uppercase text-yellow-400 tracking-[10px]">
            Events Platform
          </p>

          <h1 className="text-7xl font-bold">
            Built For Experiences
          </h1>
        </div>
      </section>

      <section className="max-w-6xl mx-auto py-20">
        <div className="space-y-10">
          {[
            {
              year: "2024",
              title: "Global Fashion Event"
            },
            {
              year: "2025",
              title: "Technology Expo"
            },
            {
              year: "2025",
              title: "Music Festival"
            }
          ].map((event) => (
            <div
              key={event.title}
              className="border-l-2 border-yellow-400 pl-8"
            >
              <p className="text-yellow-400">
                {event.year}
              </p>

              <h2 className="text-4xl font-bold">
                {event.title}
              </h2>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}