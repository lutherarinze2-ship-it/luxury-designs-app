import Hero from "../../sections/Hero";
import Collections from "../../sections/Collections";
import Products from "../../sections/Products";
import Footer from "../../sections/Footer";

export default function Home() {
  return (
    <div className="bg-black text-white">
      <Hero />
      <Collections />
      <Products />
      <Footer />
    </div>
  );
}
