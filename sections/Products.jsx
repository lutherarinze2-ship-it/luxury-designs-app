export default function Products() {
  const products = [
    {
      id: 1,
      name: "Midnight Leather Boots",
      price: "$420",
      img: "https://images.unsplash.com/photo-1549298916-b41d501d3772"
    },
    {
      id: 2,
      name: "Avant-Garde Sneakers",
      price: "$360",
      img: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb"
    },
    {
      id: 3,
      name: "Noir Statement Shoes",
      price: "$510",
      img: "https://images.unsplash.com/photo-1584735175315-9d5df23860e6"
    }
  ];

  return (
    <section className="py-24 px-6 md:px-16">
      <h3 className="text-3xl mb-12">Featured Shoes</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {products.map(p => (
          <div key={p.id} className="bg-neutral-900 rounded-2xl overflow-hidden">
            <img src={p.img} className="h-[320px] w-full object-cover" />
            <div className="p-6">
              <h4 className="text-xl">{p.name}</h4>
              <p className="opacity-70 mb-4">{p.price}</p>
              <button className="px-4 py-2 border rounded-xl hover:bg-white hover:text-black transition">
                View Product
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
