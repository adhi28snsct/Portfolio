import React from "react"
import { motion } from "framer-motion"
import { Mail, MessageCircle, ArrowRight, Send } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 px-6 md:px-12 bg-white relative overflow-hidden"
    >
      {/* Decorative Accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-zinc-200 to-transparent" />
      <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-indigo-50/60 rounded-full blur-[120px] -z-10" />

      <div className="max-w-2xl mx-auto text-center relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="flex flex-col items-center"
        >
          <Badge
            variant="outline"
            className="mb-6 border-zinc-200 bg-zinc-50 text-indigo-600 text-[10px] uppercase tracking-[0.3em] px-4 py-1.5 rounded-full"
          >
            Let’s Connect
          </Badge>

          <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 tracking-tighter mb-6">
            Have a project or opportunity?
          </h2>
        </motion.div>

        {/* Main Message */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="text-lg text-zinc-500 mb-4 leading-relaxed font-light"
        >
          I help startups and businesses build modern, scalable web applications.
          <br className="hidden md:block" />
          Open to freelance projects and real-world product development.
        </motion.p>

        <p className="text-sm text-zinc-400 mb-10">
          Also open to full-time software development roles.
        </p>

        <p className="text-xs text-zinc-400 mb-12">
          Usually replies within a few hours
        </p>

        {/* Contact Options */}
        <div className="grid gap-4 sm:grid-cols-1 max-w-md mx-auto">
          {/* Email */}
          <motion.a
            href="mailto:adhithyaarul28@gmail.com"
            whileHover={{ y: -4 }}
            className="group flex items-center justify-between p-5 bg-white border border-zinc-200 rounded-2xl
            shadow-[0_2px_10px_rgba(0,0,0,0.02)]
            hover:border-indigo-200 hover:shadow-2xl hover:shadow-indigo-500/10
            transition-all duration-300"
          >
            <div className="flex items-center gap-4">
              <div
                className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600
                group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 group-hover:scale-110"
              >
                <Mail className="w-5 h-5" />
              </div>

              <div className="text-left">
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">
                  Email
                </p>
                <span className="text-sm md:text-base font-bold text-zinc-800 tracking-tight">
                  adhithyaarul28@gmail.com
                </span>
              </div>
            </div>

            <ArrowRight className="w-4 h-4 text-zinc-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
          </motion.a>

          {/* WhatsApp */}
          <motion.a
            href="https://wa.me/918072268570"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -4 }}
            className="group flex items-center justify-between p-5 bg-white border border-zinc-200 rounded-2xl
            shadow-[0_2px_10px_rgba(0,0,0,0.02)]
            hover:border-emerald-200 hover:shadow-2xl hover:shadow-emerald-500/10
            transition-all duration-300"
          >
            <div className="flex items-center gap-4">
              <div
                className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600
                group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300 group-hover:scale-110"
              >
                <MessageCircle className="w-5 h-5" />
              </div>

              <div className="text-left">
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">
                  WhatsApp
                </p>
                <span className="text-sm md:text-base font-bold text-zinc-800 tracking-tight">
                  +91 8072268570
                </span>
              </div>
            </div>

            <ArrowRight className="w-4 h-4 text-zinc-300 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all" />
          </motion.a>
        </div>

        {/* Footer Microcopy */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 flex items-center justify-center gap-2 text-zinc-400 text-[10px] uppercase tracking-[0.4em]"
        >
          <Send className="w-3 h-3" />
          Based in India • Available Worldwide (Remote)
        </motion.div>
      </div>
    </section>
  )
}
