"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "20+", label: "Projects" },
  { value: "8", label: "Developers" },
  { value: "4+", label: "Years Experience" },
  { value: "100%", label: "Commitment" },
];

export default function About() {
  return (
    <section
      id="about"
      className="section grid lg:grid-cols-2 gap-16 items-center"
    >
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <div className="aspect-square rounded-3xl bg-gradient-to-br from-cyan-500/20 to-blue-700/10 glass flex items-center justify-center">
          <h1 className="text-6xl font-black">
            Nova<span className="text-cyan-400">Core</span>
          </h1>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="title">Who We Are</h2>

        <p className="subtitle">
          NovaCore is a passionate software development team dedicated
          to building high-quality digital solutions. We combine modern
          technologies with thoughtful design to create secure,
          scalable, and user-focused applications.
        </p>

        <div className="grid grid-cols-2 gap-5 mt-12">
          {stats.map((item) => (
            <div
              key={item.label}
              className="glass rounded-2xl p-6"
            >
              <h3 className="text-4xl font-bold text-cyan-400">
                {item.value}
              </h3>

              <p className="text-gray-400 mt-2">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}