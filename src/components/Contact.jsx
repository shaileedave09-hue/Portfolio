import { motion } from "framer-motion"
import { person } from "../data/resume"
import { IconMail, IconPhone, IconLinkedIn, IconLocation } from "./icons"

const ease = [0.25, 0.46, 0.45, 0.94]

const contacts = [
  { icon: IconMail,     label: "Email",    value: (p) => p.email,         href: (p) => "mailto:" + p.email },
  { icon: IconPhone,    label: "Mobile",   value: (p) => p.phone,         href: (p) => "tel:" + p.phone.replace(/\s/g, "") },
  { icon: IconLinkedIn, label: "LinkedIn", value: (p) => p.linkedinLabel, href: (p) => p.linkedin, external: true },
  { icon: IconLocation, label: "Location", value: (p) => p.location,      href: null },
]

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 hero-bg">
      <div className="absolute inset-0 bg-gradient-to-b from-[#111] via-[#0e0e0e]/95 to-[#0e0e0e]" />
      <div className="relative z-10 max-w-4xl mx-auto px-8 md:px-16 text-center">

        {/* Divider */}
        <motion.div
          className="flex justify-center mb-10"
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease }}
        >
          <div className="section-divider" />
        </motion.div>

        {/* Heading — word reveal */}
        <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
          <div className="overflow-hidden">
            <motion.span
              className="inline-block"
              initial={{ y: "110%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.65, ease }}
            >
              {"Let's"}
            </motion.span>
          </div>
          <div className="overflow-hidden">
            <motion.span
              className="inline-block text-[#c9a26f] text-glow-gold"
              initial={{ y: "110%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ delay: 0.1, duration: 0.65, ease }}
            >
              Connect
            </motion.span>
          </div>
        </h2>

        <motion.p
          className="text-gray-400 text-lg font-light mb-14 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.25, duration: 0.6, ease }}
        >
          Open to strategic marketing leadership roles, consulting opportunities, and brand collaboration conversations.
        </motion.p>

        {/* Contact cards */}
        <div className="flex flex-wrap justify-center gap-5">
          {contacts.map(({ icon: Icon, label, value, href, external }, i) => {
            const inner = (
              <>
                <Icon className="w-5 h-5 text-[#c9a26f]" />
                <div className="text-left">
                  <div className="text-[10px] text-gray-500 uppercase tracking-widest mb-0.5">{label}</div>
                  <div className="text-sm text-gray-200 group-hover:text-white transition-colors">{value(person)}</div>
                </div>
              </>
            )
            const baseClass =
              "flex items-center gap-3 glass rounded-2xl px-8 py-5 group"

            const card = (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: 0.3 + i * 0.08, duration: 0.55, ease }}
                whileHover={{
                  y: -3,
                  borderColor: "rgba(201,162,111,0.4)",
                  boxShadow: "0 0 24px rgba(201,162,111,0.12)",
                }}
              >
                {href ? (
                  <a
                    href={href(person)}
                    className={baseClass}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className={baseClass}>{inner}</div>
                )}
              </motion.div>
            )
            return card
          })}
        </div>
      </div>
    </section>
  )
}
