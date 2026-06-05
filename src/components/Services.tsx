"use client";

import { motion } from "framer-motion";

import Image from "next/image";

const services = [
  {
    title: "Interior Painting",
    desc: "Flawless finishes for living rooms, bedrooms, hallways, and more. We handle everything from prep to the final coat.",
    image: "/interior.png"
  },
  {
    title: "Exterior Painting",
    desc: "Protect and beautify your home's exterior with weather-resistant, premium quality masonry paints.",
    image: "/exterior.png"
  },
  {
    title: "Commercial & Domestic",
    desc: "Whether it's a single room or an entire office block, we deliver the same meticulous attention to detail.",
    image: "/commercial.png"
  }
];

export default function Services() {
  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-brand-900 tracking-tight">
            Premium Quality <span className="text-accent-600">You Can See</span>
          </h2>
          <p className="text-xl text-brand-600 leading-relaxed">
            We don't just paint walls; we transform spaces. Our meticulous preparation and premium materials ensure a flawless finish every time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="bg-brand-50 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group border border-brand-100 flex flex-col h-full"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <Image src={service.image} alt={service.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" />
                <div className="absolute inset-0 bg-brand-900/10 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>
              <div className="p-8 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold mb-4 text-brand-900 group-hover:text-accent-600 transition-colors">{service.title}</h3>
                  <p className="text-brand-600 leading-relaxed text-lg">
                    {service.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
