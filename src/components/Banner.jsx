import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const slides = [
  {
    id: 1,
    title: "Discover Next-Gen Indie Worlds",
    subtitle: "Support independent creators and dive into handcrafted adventures.",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1400&q=80",
    tag: "FEATURED INDIE",
  },
  {
    id: 2,
    title: "High-Octane Cyber Action",
    subtitle: "Feel the urban neon pulse with top-rated competitive & arcade hits.",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1400&q=80",
    tag: "TRENDING NOW",
  },
  {
    id: 3,
    title: "Play, Rate & Collect",
    subtitle: "Browse curated game ratings, developer profiles, and instant downloads.",
    image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=1400&q=80",
    tag: "COMMUNITY PICK",
  },
];

const Banner = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);

  return (
    <section className="relative h-[420px] md:h-[540px] w-full overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
      <AnimatePresence mode="wait">
        <motion.div
          key={slides[current].id}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0"
        >
          <img
            src={slides[current].image}
            alt={slides[current].title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b0e14] via-[#0b0e14]/70 to-transparent flex items-center">
            <div className="px-6 md:px-14 max-w-2xl space-y-4">
              <span className="inline-block px-3 py-1 text-xs font-bold tracking-widest bg-fuchsia-600/80 text-white rounded-full">
                {slides[current].tag}
              </span>
              <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">
                {slides[current].title}
              </h1>
              <p className="text-gray-300 text-sm md:text-lg">
                {slides[current].subtitle}
              </p>
              <Link
                to="/games"
                className="inline-block mt-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-fuchsia-600 text-white font-bold hover:opacity-90 transition shadow-lg shadow-cyan-500/20"
              >
                Explore Library
              </Link>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <button
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/50 hover:bg-cyan-500/80 text-white transition cursor-pointer"
      >
        <FaChevronLeft />
      </button>
      <button
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/50 hover:bg-cyan-500/80 text-white transition cursor-pointer"
      >
        <FaChevronRight />
      </button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`h-2.5 rounded-full transition-all cursor-pointer ${
              idx === current ? "w-8 bg-cyan-400" : "w-2.5 bg-white/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Banner;
