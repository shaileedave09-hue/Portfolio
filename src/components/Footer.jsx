import { motion } from "framer-motion"

export default function Footer() {
  return (
    <motion.footer
      className="border-t border-[#1e1e1e] py-8 text-center"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.8 }}
    >
      <p className="text-xs text-gray-600 tracking-widest uppercase">
        Shailee Dave &nbsp;&middot;&nbsp; Marketing & Communications &nbsp;&middot;&nbsp; &copy; {new Date().getFullYear()}
      </p>
    </motion.footer>
  )
}
