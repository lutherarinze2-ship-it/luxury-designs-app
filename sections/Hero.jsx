import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="h-screen relative flex items-center justify-center">
      <img
        src="https://images.unsplash.com/photo-1520975916090-3105956dac38"
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      />
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative text-6xl md:text-8xl font-bold"
      >
        THROUGH TIME
      </motion.h1>
    </section>
  );
}
