export default function Collections() {
  const cities = ["New York", "Los Angeles"];

  return (
    <section className="py-24 px-6 md:px-16 grid grid-cols-1 md:grid-cols-2 gap-12">
      {cities.map(city => (
        <div key={city} className="relative rounded-2xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1552374196-c4e7ffc6e126"
            className="h-[500px] w-full object-cover"
          />
          <div className="absolute bottom-8 left-8">
            <h2 className="text-4xl font-semibold">{city}</h2>
            <p className="opacity-70">Limited Collection</p>
          </div>
        </div>
      ))}
    </section>
  );
}
