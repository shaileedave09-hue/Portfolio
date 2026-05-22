import { motion } from "framer-motion"
import { certifications, education } from "../data/resume"
import { IconCheck, IconGraduation } from "./icons"

const ease = [0.25, 0.46, 0.45, 0.94]

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-28">
      <div className="max-w-6xl mx-auto px-8 md:px-16">
        <motion.div
          className="flex items-center gap-4 mb-14"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease }}
        >
          <div className="section-divider" />
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#c9a26f] font-medium">Credentials</span>
        </motion.div>

        <motion.h2
          className="text-4xl md:text-5xl font-bold text-white mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.65, delay: 0.1, ease }}
        >
          Certifi<span className="text-[#c9a26f] text-glow-gold">cations</span>
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: i * 0.08, ease }}
              whileHover={{ scale: 1.02, borderColor: "rgba(201,162,111,0.35)" }}
              className="cert-badge"
            >
              <div className="w-9 h-9 rounded-lg bg-[#c9a26f]/10 border border-[#c9a26f]/20 flex items-center justify-center flex-shrink-0">
                <IconCheck className="w-4 h-4 text-[#c9a26f]" />
              </div>
              <div>
                <div className="text-sm font-semibold text-white mb-0.5">{c.title}</div>
                <div className="text-xs text-gray-500">{c.category}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-10 comp-card flex gap-4 items-start max-w-md"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55, delay: 0.3, ease }}
        >
          <div className="w-9 h-9 rounded-lg bg-[#c9a26f]/10 border border-[#c9a26f]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
            <IconGraduation className="w-4 h-4 text-[#c9a26f]" />
          </div>
          <div>
            <div className="text-sm font-semibold text-white mb-0.5">{education.degree}</div>
            <div className="text-xs text-gray-500">{education.institution}</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
