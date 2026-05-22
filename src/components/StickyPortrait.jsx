import { useEffect, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

export default function StickyPortrait() {
  const [exitStart, setExitStart] = useState(99999)

  useEffect(() => {
    const measure = () => {
      const exp = document.getElementById("experience")
      if (exp) {
        // Begin fading 300px before the Experience section reaches the viewport top
        setExitStart(exp.offsetTop - window.innerHeight * 0.35)
      }
    }
    measure()
    window.addEventListener("resize", measure)
    return () => window.removeEventListener("resize", measure)
  }, [])

  const { scrollY } = useScroll()

  // Scroll-driven fade-out: visible until near Experience, then disappears
  const scrollOpacity = useTransform(
    scrollY,
    [exitStart, exitStart + 280],
    [1, 0]
  )

  return (
    // Entrance: scale + fade in on load, just like the original Hero portrait
    <motion.div
      className="hidden lg:flex fixed right-0 top-0 h-screen w-[52%] xl:w-[50%] items-end justify-end pointer-events-none"
      style={{ zIndex: 5, opacity: scrollOpacity }}
      initial={{ opacity: 0, scale: 1.05 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.3, duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {/* Left-edge gradient — same as original Hero portrait */}
      <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-[#111111] via-[#111111]/60 to-transparent z-10" />
      {/* Bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#111111] to-transparent z-10" />

      <img
        src="/shailee.png"
        alt="Shailee Dave"
        className="relative z-0 h-full max-h-[95%] w-auto object-contain object-bottom drop-shadow-[0_10px_40px_rgba(0,0,0,0.9)]"
      />
    </motion.div>
  )
}
