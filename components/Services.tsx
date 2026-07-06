"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Smartphone,
  Database,
  Globe,
  Palette,
  Cloud,
} from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Web Development",
    desc: "Modern web applications using React and Next.js.",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    desc: "Cross-platform mobile applications.",
  },
  {
    icon: Database,
    title: "Backend APIs",
    desc: "Secure REST APIs with Laravel.",
  },
  {
    icon: Globe,
    title: "Deployment",
    desc: "Production-ready cloud deployment.",
  },
  {
    icon: Palette,
    title: "UI / UX",
    desc: "Modern user-centered interfaces.",
  },
  {
    icon: Cloud,
    title: "Cloud",
    desc: "Docker, VPS and cloud infrastructure.",
  },
];

export default function Services() {
  return (
    <section id="services" className="section">
      <h2 className="title text-center">
        Our Services
      </h2>

      <p className="subtitle text-center mx-auto">
        We transform ideas into reliable digital products using
        modern technologies.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
        {services.map((service, index) => {
          const Icon = service.icon;

          return (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{
                y: -8,
                scale: 1.03,
              }}
              viewport={{ once: true }}
              className="glass rounded-3xl p-8"
            >
              <Icon
                size={42}
                className="text-cyan-400"
              />

              <h3 className="text-2xl font-semibold mt-6">
                {service.title}
              </h3>

              <p className="text-gray-400 mt-4">
                {service.desc}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}