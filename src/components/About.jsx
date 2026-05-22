import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { person, whatIBring } from "../data/resume"
import { IconChart, IconGlobe, IconTeam } from "./icons"

// Must be identical to Hero.jsx — this is what creates the seamless scroll effect
const BG_URL =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuB_OOuiVkHA95ArjzwD3hwtzUC2g8fIROv9Wrwtc9uFqRSJdfdKO0iusn5uYWWfpUbJqqZ-toFzhF7gp2-iKl35gk_2bV4ZmkbG0IJ1x_ITsGeXvkKr_CK3TH8e91wgJ89nldV11vmW-keczxRRgqc9LS9nxHIhrDomJ44l7omH9Y7qIBRk75sCqeIT9B3Eje3J2Cikq1cIskiPVH89KVXbInd3hxHGofULryd-Vw9M2F0jaS2dTq4dBew1vyP1Wdy4BPc67PI6plI"

const iconMap = { chart: IconChart, globe: IconGlobe, team: IconTeam }
const ease = [0.25, 0.46, 0.45, 0.94]

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease, delay } },
})

const narrative = [
  {
    lead: "My journey",
    body: "spans over eight years across four industries — from industrial machinery and sustainable print technologies to real estate conglomerates and food-tech. Each chapter has sharpened how I think about brands, audiences, and growth.",
  },
  {
    lead: "At Arrow Digital,",
    body: "I rose from Brand Manager to Product Manager for Garment Printing Technologies — the primary technical and marketing lead for the Pan-India market. Within my first year, I was selected to represent Asian countries at an international industry meeting. That experience shaped how I approach global market expansion.",
  },
  {
    lead: "Before that,",
    body: "I spent six years directing digital and trade-based marketing for specialized CNC and Robotic Waterjet/Laser machinery at A Innovative International Ltd. — building a premium manufacturer's reputation across global markets.",
  },
  {
    lead: "Today,",
    body: "as Associate Vice President at SharEat, I lead strategic marketing communications, brand development, and portfolio positioning for a growing food products company — connecting consumer insight to integrated campaign execution.",
  },
]

function NarrativeBlock({ item, delay, inView }) {
  return (
    <motion.p
      variants={fadeUp(delay)}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="text-sm text-gray-400 font-light leading-relaxed"
    >
      <span className="text-[#c9a26f] font-medium">{item.lead} </span>
      {item.body}
    </motion.p>
  )
}

function BringCard({ item, delay, inView }) {
  const Icon = iconMap[item.icon]
  return (
    <motion.div
      variants={fadeUp(delay)}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="flex gap-4 items-start px-5 py-4 rounded-xl border border-[#332d24]/60 bg-black/30 backdrop-blur-sm"
    >
      <div className="w-9 h-9 rounded-lg bg-[#c9a26f]/10 border border-[#c9a26f]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
        {Icon && <Icon className="w-4 h-4 text-[#c9a26f]" />}
      </div>
      <div>
        <div className="font-semibold text-white text-sm mb-1">{item.title}</div>
        <p className="text-xs text-gray-400 font-light leading-relaxed">{item.desc}</p>
      </div>
    </motion.div>
  )
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-60px" })

  return (
    <section
      id="about"
      ref={ref}
      className="relative min-h-screen flex flex-col overflow-hidden"
    >
      {/* ── Background: identical config to Hero so the image appears frozen ── */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: `url('${BG_URL}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      />
      {/* Overlay 1: identical left-to-right gradient to Hero */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0e0e0e]/98 via-[#111111]/90 to-[#111111]/30" />
      {/* Overlay 2: top transparent → bottom dark (fades into Experience) */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#111111]" />

      {/* ── Content ── */}
      <div className="relative z-10 flex flex-1 w-full py-24 md:py-32">

        {/* Left: text — same column width as Hero left column */}
        <div className="w-full lg:w-[55%] xl:w-[52%] px-10 md:px-16 flex flex-col justify-center">

          {/* Section label */}
          <motion.div
            variants={fadeUp(0)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="flex items-center gap-4 mb-8"
          >
            <div className="section-divider" />
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#c9a26f] font-medium">
              About Me
            </span>
          </motion.div>

          {/* Greeting */}
          <motion.p
            variants={fadeUp(0.08)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="text-[#c9a26f]/70 text-base font-light tracking-wide mb-2"
          >
            Hi, I'm
          </motion.p>

          <motion.h2
            variants={fadeUp(0.14)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="text-4xl md:text-5xl font-bold text-white leading-tight mb-2"
          >
            Shailee Dave.
          </motion.h2>

          <motion.p
            variants={fadeUp(0.2)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="text-[#c9a26f] text-sm font-medium tracking-wide mb-8"
          >
            {person.title}
          </motion.p>

          {/* Opening belief statement */}
          <motion.p
            variants={fadeUp(0.26)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="text-gray-300 text-base leading-relaxed font-light mb-6"
          >
            I'm a marketing and communications professional who builds brands that connect — across industries, markets, and mediums. What drives me is the belief that great marketing bridges the gap between what a product does and why it matters to the people it serves.
          </motion.p>

          {/* Narrative: career story in first person */}
          <div className="flex flex-col gap-4 mb-10">
            {narrative.map((item, i) => (
              <NarrativeBlock key={i} item={item} delay={0.32 + i * 0.08} inView={inView} />
            ))}
          </div>

          {/* Stats — same layout as Hero stats row */}
          <motion.div
            variants={fadeUp(0.65)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 pb-10 mb-10 border-b border-[#332d24]/50"
          >
            {person.stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-1">
                <span className="text-2xl font-bold text-[#c9a26f] text-glow-gold">{s.value}</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-wider leading-tight">
                  {s.label}
                </span>
              </div>
            ))}
          </motion.div>

          {/* What I Bring */}
          <motion.p
            variants={fadeUp(0.7)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="text-[11px] uppercase tracking-[0.18em] text-[#c9a26f] font-medium mb-4"
          >
            What I Bring
          </motion.p>
          <div className="flex flex-col gap-3">
            {whatIBring.map((item, i) => (
              <BringCard key={item.title} item={item} delay={0.75 + i * 0.1} inView={inView} />
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
