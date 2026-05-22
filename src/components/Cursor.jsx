import { useEffect, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

export default function Cursor() {
  const [visible, setVisible] = useState(false)

  const mx = useMotionValue(0)
  const my = useMotionValue(0)

  const dotX = useSpring(mx, { stiffness: 1000, damping: 60 })
  const dotY = useSpring(my, { stiffness: 1000, damping: 60 })
  const ringX = useSpring(mx, { stiffness: 140, damping: 22 })
  const ringY = useSpring(my, { stiffness: 140, damping: 22 })

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return
    document.body.style.cursor = "none"

    const move = (e) => {
      if (!visible) setVisible(true)
      mx.set(e.clientX)
      my.set(e.clientY)
    }

    window.addEventListener("mousemove", move)
    return () => {
      window.removeEventListener("mousemove", move)
      document.body.style.cursor = ""
    }
  }, [visible, mx, my])

  if (!visible) return null

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 z-[9999] w-3 h-3 rounded-full bg-[#c9a26f] pointer-events-none"
        style={{ x: dotX, y: dotY, translateX: "-50%", translateY: "-50%" }}
      />
      <motion.div
        className="fixed top-0 left-0 z-[9998] w-8 h-8 rounded-full border border-[#c9a26f]/50 pointer-events-none"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
      />
    </>
  )
}
