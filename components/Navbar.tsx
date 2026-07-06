"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const links = [
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Team", href: "#team" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-slate-950/70 border-b border-white/10">

      <div className="max-w-7xl mx-auto h-20 px-6 flex items-center justify-between">

        <Link href="/" className="text-2xl font-bold">
          Nova<span className="text-cyan-400">Core</span>
        </Link>

        {/* Desktop */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <li key={link.name}>
              <Link
                href={link.href}
                className="hover:text-cyan-400 transition"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="#contact"
          className="hidden md:block px-5 py-2 rounded-full bg-cyan-500 hover:bg-cyan-400 transition"
        >
          Start a Project
        </Link>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -25 }}
            className="md:hidden border-t border-white/10 bg-slate-950/95 backdrop-blur-xl"
          >
            <div className="flex flex-col p-6 gap-6">

              {links.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-lg hover:text-cyan-400"
                >
                  {link.name}
                </Link>
              ))}

              <Link
                href="mailto:novacore@gmail.com"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-xl bg-cyan-500 px-5 py-3 text-center hover:bg-cyan-400"
              >
                Hire Us
              </Link>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </nav>
  );
}