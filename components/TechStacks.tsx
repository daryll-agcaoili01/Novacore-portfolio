"use client";

import { motion } from "framer-motion";

const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "Laravel",
  "Node.js",
  "Express",
  "Prisma",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "Docker",
  "Git",
  "GitHub",
  "Tailwind CSS",
  "Framer Motion",
  "Figma",
];

export default function TechStack() {
  return (
    <section className="section overflow-hidden">

      <h2 className="title text-center">
        Technologies We Use
      </h2>

      <p className="subtitle text-center mx-auto">
        Modern technologies for building scalable digital products.
      </p>

      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear",
        }}
        className="flex gap-6 mt-16 whitespace-nowrap"
      >
        {[...technologies, ...technologies].map((tech, index) => (
          <div
            key={index}
            className="glass rounded-full px-8 py-4 text-lg font-medium text-cyan-400"
          >
            {tech}
          </div>
        ))}
      </motion.div>
    </section>
  );
}