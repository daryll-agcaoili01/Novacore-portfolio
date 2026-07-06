"use client";

import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Image from "next/image";
import { team } from "../app/data/team";

export default function Team() {
  return (
    <section id="team" className="section">

      <h2 className="title text-center">
        Meet Our Developers
      </h2>

      <p className="subtitle text-center mx-auto">
        Passionate developers working together to build reliable,
        scalable and beautiful software.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

        {team.map((member, index) => (

          <motion.div
            key={member.name}
            initial={{ opacity:0, y:50 }}
            whileInView={{ opacity:1, y:0 }}
            transition={{ delay:index*.15 }}
            whileHover={{
              y:-10,
              scale:1.03,
            }}
            viewport={{ once:true }}
            className="glass rounded-3xl overflow-hidden"
          >

            <div className="relative h-72">

              <Image
                src={member.image}
                alt={member.name}
                fill
                className="object-cover"
              />

            </div>

            <div className="p-6">

              <h3 className="text-2xl font-semibold">
                {member.name}
              </h3>

              <p className="text-cyan-400 mt-2">
                {member.role}
              </p>

              <p className="text-gray-400 mt-4 text-sm">
                {member.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-5">

                {member.skills.map(skill=>(
                  <span
                    key={skill}
                    className="bg-cyan-500/20 text-cyan-400 px-3 py-1 rounded-full text-xs"
                  >
                    {skill}
                  </span>
                ))}

              </div>

              <div className="flex gap-4 mt-6">

                <button className="p-3 rounded-full glass hover:bg-cyan-500 transition">
                  <FaGithub size={18}/>
                </button>

                <button className="p-3 rounded-full glass hover:bg-cyan-500 transition">
                  <FaLinkedin size={18}/>
                </button>

              </div>

            </div>

          </motion.div>

        ))}

      </div>

    </section>
  );
}