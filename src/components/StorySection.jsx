export default function StorySection({
  title,
  description,
  image,
}) {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <img
          src={image}
          alt={title}
          className="rounded-xl"
        />

        <div>
          <h2 className="text-5xl font-bold mb-6">
            {title}
          </h2>

          <p className="text-zinc-300 leading-8">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}