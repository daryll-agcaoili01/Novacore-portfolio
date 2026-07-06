"use client";

import CountUp from "react-countup";
import { motion } from "framer-motion";

const stats = [
  {
    end: 25,
    suffix: "+",
    title: "Projects",
  },
  {
    end: 10,
    suffix: "",
    title: "Developers",
  },
  {
    end: 100,
    suffix: "%",
    title: "Client Satisfaction",
  },
  {
    end: 5,
    suffix: "+",
    title: "Years Experience",
  },
];

export default function Stats() {
  return (
    <section className="section">

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

        {stats.map((stat, index) => (

          <motion.div
            key={stat.title}
            initial={{ opacity:0, y:50 }}
            whileInView={{ opacity:1, y:0 }}
            transition={{ delay:index*.15 }}
            viewport={{ once:true }}
            className="glass rounded-3xl p-10 text-center"
          >

            <h2 className="text-5xl font-black text-cyan-400">

              <CountUp
                end={stat.end}
                duration={2}
              />

              {stat.suffix}

            </h2>

            <p className="text-gray-400 mt-3">
              {stat.title}
            </p>

          </motion.div>

        ))}

      </div>

    </section>
  );
}