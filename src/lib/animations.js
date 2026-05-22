const ease = [0.25, 0.46, 0.45, 0.94]

export const fadeUp = (delay = 0, duration = 0.7) => ({
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration, ease, delay } },
})

export const fadeLeft = (delay = 0) => ({
  hidden: { opacity: 0, x: -48 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease, delay } },
})

export const scaleIn = (delay = 0) => ({
  hidden: { opacity: 0, scale: 0.88, y: 20 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease, delay } },
})

export const staggerContainer = (staggerChildren = 0.1, delayChildren = 0) => ({
  hidden: {},
  visible: { transition: { staggerChildren, delayChildren } },
})

export const wordReveal = {
  hidden: { y: "110%" },
  visible: (i = 0) => ({
    y: 0,
    transition: { delay: i * 0.08, duration: 0.65, ease },
  }),
}

export const slideUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease },
  },
}
