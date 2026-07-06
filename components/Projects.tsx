"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {ExternalLink } from "lucide-react";
import{ FaGithub} from 'react-icons/fa'
import { projects } from "../app/data/project";

export default function Projects() {
  return (
    <section id="projects" className="section">

      <h2 className="title text-center">
        Featured Projects
      </h2>

      <p className="subtitle text-center mx-auto">
        Some of the digital solutions we've designed and developed.
      </p>

      <div className="space-y-12 mt-16">

        {projects.map((project,index)=>(

          <motion.div
            key={project.id}
            initial={{ opacity:0, y:60 }}
            whileInView={{ opacity:1, y:0 }}
            transition={{ delay:index*.2 }}
            viewport={{ once:true }}
            className="glass rounded-3xl overflow-hidden grid lg:grid-cols-2"
          >

            <div className="relative min-h-[320px]">

              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover hover:scale-105 transition duration-700"
              />

            </div>

            <div className="p-10 flex flex-col justify-center items-center">

              <h3 className="text-4xl font-bold">
                {project.title}
              </h3>

              <p className="text-gray-400 mt-5 leading-7">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3 mt-8">

                {project.technologies.map((tech)=>(
                  <span
                    key={tech}
                    className="px-4 py-2 rounded-full bg-cyan-500/20 text-cyan-400"
                  >
                    {tech}
                  </span>
                ))}

              </div>

              <div className="flex gap-5 mt-10">

                <button className="flex items-center gap-2 px-5 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400">

                  <ExternalLink size={18}/>

                  Live Demo

                </button>

                <button className="flex items-center gap-2 px-5 py-3 rounded-xl border border-white/20 hover:border-cyan-400">

                  <FaGithub size={18}/>

                  GitHub

                </button>

              </div>

            </div>

          </motion.div>

        ))}

      </div>

    </section>
  );
}