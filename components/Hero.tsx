"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-slate-950 to-slate-950" />

      <div className="max-w-7xl mx-auto px-8 relative z-10">

        <motion.h1
          initial={{ opacity:0,y:30 }}
          animate={{ opacity:1,y:0 }}
          transition={{ duration:.8 }}
          className="text-6xl md:text-6xl font-black leading-tight"
        >
          Building
          <br/>
          Modern
          <span className="text-cyan-400"> Digital</span>
          <br/>
          Solutions
        </motion.h1>

        <motion.p
          initial={{ opacity:0 }}
          animate={{ opacity:1 }}
          transition={{ delay:.4 }}
          className="mt-8 max-w-2xl text-xl text-gray-300"
        >
          NovaCore is a team of passionate developers building
          scalable websites, applications and digital products.
        </motion.p>

        <motion.div
          initial={{ opacity:0 }}
          animate={{ opacity:1 }}
          transition={{ delay:.8 }}
          className="flex gap-5 mt-10"
        >
          <Link href={'#projects'}><button className="px-7 py-4 rounded-xl bg-cyan-500 flex items-center gap-2 hover:bg-cyan-400">
            Explore Projects
            <ArrowRight size={18}/>
          </button></Link>

          <Link href={'#team'}><button className="px-7 py-4 rounded-xl border border-white/20 hover:border-cyan-400">
            Meet the Team
          </button></Link>
        </motion.div>

      </div>
    </section>
  );
}