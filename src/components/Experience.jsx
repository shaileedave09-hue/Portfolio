import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { experience } from "../data/resume"

const ease = [0.25, 0.46, 0.45, 0.94]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2 } },
}

const itemVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.75, ease } },
}

const achieveVariants = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1], delay: 0.25 },
  },
}

function AchievementBadge({ text }) {
  return (
    <motion.div
      variants={achieveVariants}
      className="glass rounded-xl px-5 py-4 flex gap-3 items-start border border-emerald-900/40 mt-5"
    >
      <svg className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      </svg>
      <p className="text-sm text-emerald-300 font-light">{text}</p>
    </motion.div>
  )
}

function ExperienceItem({ job, isLast, isCurrent }) {
  return (
    <motion.div
      variants={itemVariants}
      className={"relative pl-10 " + (isLast ? "" : "pb-16") + " border-l border-[#332d24]" + (isLast ? "/50" : "")}
    >
      {isCurrent ? (
        <motion.div
          className="absolute -left-[5px] top-1 w-[10px] h-[10px] rounded-full"
          style={{ background: job.dotColor }}
          animate={{
            boxShadow: [
              `0 0 5px ${job.dotGlow}`,
              `0 0 18px ${job.dotGlow}`,
              `0 0 5px ${job.dotGlow}`,
            ],
          }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        />
      ) : (
        <div
          className="absolute -left-[5px] top-1 w-[10px] h-[10px] rounded-full"
          style={{
            background: job.dotColor,
            boxShadow: job.dotGlow !== "none" ? `0 0 8px ${job.dotGlow}` : "none",
          }}
        />
      )}

      <div className="flex flex-wrap items-center gap-3 mb-3">
        <span
          className="text-[11px] uppercase tracking-widest font-medium glass rounded-full px-4 py-1"
          style={{ color: job.dotColor }}
        >
          {job.period}
        </span>
        {job.badge === "Current Role" && (
          <span className="text-[11px] text-gray-500">{job.badge}</span>
        )}
        {job.badge === "Key Achievement" && (
          <span className="text-[10px] text-emerald-500 border border-emerald-800 rounded-full px-3 py-0.5">
            {job.badge}
          </span>
        )}
      </div>

      <h3 className="text-xl font-bold text-white mb-1">{job.role}</h3>
      <p className="text-[#c9a26f] text-sm font-medium mb-5">
        {job.company} &middot; {job.location}
      </p>

      <ul className="flex flex-col gap-3">
        {job.points.map((pt) => (
          <li key={pt} className="flex gap-3 text-gray-300 text-sm font-light leading-relaxed">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#c9a26f]/50 flex-shrink-0" />
            {pt}
          </li>
        ))}
      </ul>

      {job.achievement && <AchievementBadge text={job.achievement} />}
    </motion.div>
  )
}

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section id="experience" className="relative py-28">
      <div className="max-w-6xl mx-auto px-8 md:px-16">
        <motion.div
          className="flex items-center gap-4 mb-14"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease }}
        >
          <div className="section-divider" />
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#c9a26f] font-medium">
            Career Journey
          </span>
        </motion.div>

        <motion.h2
          className="text-4xl md:text-5xl font-bold text-white mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.65, delay: 0.1, ease }}
        >
          Work <span className="text-[#c9a26f] text-glow-gold">Experience</span>
        </motion.h2>

        <motion.div
          ref={ref}
          className="flex flex-col"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {experience.map((job, i) => (
            <ExperienceItem
              key={job.role}
              job={job}
              isLast={i === experience.length - 1}
              isCurrent={job.badge === "Current Role"}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
