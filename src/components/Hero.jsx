import { useRef } from "react"
import { motion } from "framer-motion"
import { person } from "../data/resume"
import { IconMail, IconPhone, IconLinkedIn } from "./icons"

const BG_URL =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuB_OOuiVkHA95ArjzwD3hwtzUC2g8fIROv9Wrwtc9uFqRSJdfdKO0iusn5uYWWfpUbJqqZ-toFzhF7gp2-iKl35gk_2bV4ZmkbG0IJ1x_ITsGeXvkKr_CK3TH8e91wgJ89nldV11vmW-keczxRRgqc9LS9nxHIhrDomJ44l7omH9Y7qIBRk75sCqeIT9B3Eje3J2Cikq1cIskiPVH89KVXbInd3hxHGofULryd-Vw9M2F0jaS2dTq4dBew1vyP1Wdy4BPc67PI6plI"

const ease = [0.25, 0.46, 0.45, 0.94]

function WordLine({ text, className, baseDelay = 0, goldClass = "" }) {
  const words = text.split(" ")
  return (
    <span className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.22em] last:mr-0">
          <motion.span
            className={"inline-block " + goldClass}
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ delay: baseDelay + i * 0.09, duration: 0.65, ease }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export default function Hero() {
  const sectionRef = useRef(null)

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col overflow-hidden"
    >
      {/* Background — fixed to viewport so About section continues it seamlessly */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: `url('${BG_URL}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      />
      {/* Overlays — must match About exactly */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0e0e0e]/98 via-[#111111]/90 to-[#111111]/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/40 via-transparent to-transparent" />

      {/* Specialties bar */}
      <motion.nav
        className="relative z-20 flex items-center px-10 pt-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        <ul className="flex items-center gap-2 text-[#c9a26f] text-[11px] tracking-[0.18em] uppercase font-medium">
          {person.specialties.map((s, i) => (
            <motion.li
              key={s}
              className="flex items-center gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 + i * 0.07 }}
            >
              {i > 0 && (
                <span className="text-[#c9a26f]/50">
                  <svg width="4" height="4" viewBox="0 0 4 4" fill="currentColor">
                    <circle cx="2" cy="2" r="2" />
                  </svg>
                </span>
              )}
              {s}
            </motion.li>
          ))}
        </ul>
      </motion.nav>

      {/* Main content */}
      <div className="relative z-10 flex flex-1 w-full">

        {/* Left column */}
        <div className="flex flex-col justify-between w-full lg:w-[55%] xl:w-[52%] px-10 md:px-16 pt-10 pb-10">
          <div>
            {/* Name + title */}
            <motion.div
              className="mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.7, ease }}
            >
              <h1 className="text-[#c9a26f] text-xl md:text-2xl font-semibold tracking-wide mb-1 text-glow-gold">
                {person.name}
              </h1>
              <p className="text-gray-300 text-sm md:text-base font-light tracking-wide">
                {person.title}
              </p>
            </motion.div>

            {/* Headline word reveal */}
            <div className="mb-8">
              <h2 className="text-[clamp(3.5rem,8vw,7rem)] font-extrabold leading-[0.9] tracking-[-0.03em] drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)]">
                <WordLine
                  text={person.heroHeadline[0]}
                  baseDelay={0.25}
                  className="text-white"
                />
              </h2>
              <h2 className="text-[clamp(3rem,7vw,6rem)] font-extrabold leading-[0.9] tracking-[-0.03em]">
                <WordLine
                  text={person.heroHeadline[1]}
                  baseDelay={0.38}
                  className=""
                  goldClass="text-[#c9a26f] text-glow-gold"
                />
              </h2>
            </div>

            {/* Badges stagger */}
            <motion.div
              className="flex flex-wrap gap-3 mb-8"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.07, delayChildren: 0.68 } },
              }}
            >
              {person.badges.map((b) => (
                <motion.div
                  key={b.label}
                  variants={{
                    hidden: { opacity: 0, y: 18 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
                  }}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[#332d24] bg-[#111111]/70 backdrop-blur-md shadow-[0_0_10px_rgba(0,0,0,0.5)]"
                >
                  <div
                    className="w-6 h-6 rounded flex items-center justify-center text-[10px] font-bold flex-shrink-0"
                    style={{ background: b.bg, color: b.fg }}
                  >
                    {b.abbr}
                  </div>
                  <span className="text-sm text-gray-200">{b.label}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* Tagline */}
            <motion.p
              className="text-gray-300 text-base md:text-lg font-light max-w-lg leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.7, ease }}
            >
              {person.tagline}
            </motion.p>
          </div>

          {/* Contact bar */}
          <motion.div
            className="mt-10"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.25, duration: 0.7, ease }}
          >
            <div className="inline-flex flex-wrap items-center gap-5 glass rounded-full px-7 py-3 text-gray-300 text-sm">
              <a
                href={"mailto:" + person.email}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <IconMail className="w-4 h-4 text-[#c9a26f]" />
                {person.email}
              </a>
              <span className="w-px h-4 bg-[#332d24]" />
              <a
                href={"tel:" + person.phone.replace(/\s/g, "")}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <IconPhone className="w-4 h-4 text-[#c9a26f]" />
                {person.phone}
              </a>
              <span className="w-px h-4 bg-[#332d24]" />
              <a
                href={person.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <IconLinkedIn className="w-4 h-4 text-[#c9a26f]" />
                {person.linkedinLabel}
              </a>
            </div>
          </motion.div>
        </div>

        {/* Quote overlay — right side, visible only on large screens */}
        <div className="hidden lg:block absolute top-28 right-14 text-right z-20">
          <motion.p
            className="text-white font-light text-base leading-snug drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.8, ease }}
          >
            Strategy with purpose.<br />
            Marketing with impact.
          </motion.p>
          <motion.div
            className="w-12 h-[2px] bg-[#c9a26f] ml-auto mt-2 shadow-[0_0_8px_rgba(201,162,111,0.8)]"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.0, duration: 0.5, ease }}
            style={{ transformOrigin: "right" }}
          />
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6 }}
      >
        <span className="text-[10px] uppercase tracking-[0.2em] text-[#c9a26f]/50">Scroll</span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
        >
          <svg className="w-5 h-5 text-[#c9a26f]/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  )
}
