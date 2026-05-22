import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

const links = [
  { label: "About",          href: "#about" },
  { label: "Experience",     href: "#experience" },
  { label: "Skills",         href: "#competencies" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact",        href: "#contact" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50"
      animate={{
        paddingTop: scrolled ? "12px" : "0px",
        paddingBottom: scrolled ? "12px" : "0px",
        backgroundColor: scrolled ? "rgba(17,17,17,0.92)" : "rgba(17,17,17,0)",
        backdropFilter: scrolled ? "blur(14px)" : "blur(0px)",
        borderBottomColor: scrolled ? "rgba(51,45,36,0.6)" : "rgba(51,45,36,0)",
      }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      style={{ borderBottomWidth: 1, borderBottomStyle: "solid" }}
    >
      <AnimatePresence>
        {scrolled && (
          <motion.div
            key="nav-inner"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="max-w-7xl mx-auto px-10 flex items-center justify-between"
          >
            <motion.a
              href="#hero"
              className="text-[#c9a26f] font-semibold text-sm tracking-wide"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05, duration: 0.3 }}
            >
              Shailee Dave
            </motion.a>
            <nav className="flex items-center gap-6">
              {links.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  className="nav-link"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.3 }}
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
