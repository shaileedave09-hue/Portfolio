import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { competencies } from "../data/resume"
import { DynamicIcon } from "./icons"

const ease = [0.25, 0.46, 0.45, 0.94]

function CompCard({ item, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-40px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9, y: 24 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease }}
      whileHover={{ y: -5 }}
      className="comp-card cursor-default"
    >
      <div className="w-10 h-10 rounded-lg bg-[#c9a26f]/10 border border-[#c9a26f]/20 flex items-center justify-center mb-5">
        <DynamicIcon name={item.icon} className="w-5 h-5 text-[#c9a26f]" />
      </div>
      <h3 className="font-semibold text-white mb-4">{item.title}</h3>
      <div className="flex flex-col gap-2">
        {item.items.map((s, i) => (
          <motion.span
            key={s}
            initial={{ opacity: 0, x: -10 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.4, delay: index * 0.1 + 0.25 + i * 0.06, ease }}
            className="text-sm text-gray-400 font-light"
          >
            {s}
          </motion.span>
        ))}
      </div>
    </motion.div>
  )
}

export default function Competencies() {
  return (
    <section id="competencies" className="relative py-28 section-bg">
      <div className="max-w-6xl mx-auto px-8 md:px-16">
        <motion.div
          className="flex items-center gap-4 mb-14"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease }}
        >
          <div className="section-divider" />
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#c9a26f] font-medium">Expertise</span>
        </motion.div>

        <motion.h2
          className="text-4xl md:text-5xl font-bold text-white mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.65, delay: 0.1, ease }}
        >
          Core <span className="text-[#c9a26f] text-glow-gold">Competencies</span>
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {competencies.map((c, i) => (
            <CompCard key={c.title} item={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
