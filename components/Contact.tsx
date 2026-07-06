"use client";

import {FaGithub, FaLinkedin,FaFacebook  } from "react-icons/fa";
import { motion } from "framer-motion";
import {Mail} from 'lucide-react'
export default function Contact() {
  return (
    <section
      id="contact"
      className="section"
    >

      <motion.div
        initial={{ opacity:0, scale:.9 }}
        whileInView={{ opacity:1, scale:1 }}
        viewport={{ once:true }}
        className="glass rounded-[40px] p-14 text-center grid items-center justify-center"
      >

        <h2 className="text-5xl font-bold">
          Let's Build Something Amazing
        </h2>

        <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
          Have an idea? We'd love to hear it.
          NovaCore is ready to help turn your vision into reality.
        </p>

        <a
          href="mailto:novacore@gmail.com"
          className="inline-flex mt-10 items-center gap-3 bg-cyan-500 hover:bg-cyan-400 px-8 py-4 rounded-xl mx-auto"
        >
          <Mail />

          novacore@gmail.com
        </a>

        <div className="flex justify-center gap-5 mt-10">

          {[FaGithub, FaLinkedin, FaFacebook].map((Icon, index)=>(

            <button
              key={index}
              className="glass p-4 rounded-full hover:bg-cyan-500 transition"
            >
              <Icon/>
            </button>

          ))}

        </div>

      </motion.div>

    </section>
  );
}