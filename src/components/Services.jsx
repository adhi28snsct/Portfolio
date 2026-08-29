import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Code2, Server, Calculator, Layers, ArrowUpRight } from "lucide-react";

const services = [
  {
    title: "Full-Stack Web Development",
    description:
      "Custom high-performance websites and web applications built from scratch with Next.js, React, Tailwind CSS, and Node.js. Focused on modern UI/UX, SEO, and fast load times.",
    icon: Code2,
    deliverables: ["Custom Next.js Apps", "Responsive UI/UX", "SEO & Speed Optimization"],
  },
  {
    title: "SaaS Product Engineering",
    description:
      "End-to-end SaaS application development featuring user authentication, role-based access control (RBAC), subscription management, and scalable cloud databases.",
    icon: Server,
    deliverables: ["Multi-Tenant Portals", "Authentication & Security", "Admin Dashboards"],
  },
  {
    title: "Interactive Scoping & Cost Calculators",
    description:
      "Self-serve estimation tools (like the AdaptWeb Cost Calculator) that empower prospective clients to configure custom pricing matrices, auto-generate PDF quotes, and capture qualified leads.",
    icon: Calculator,
    deliverables: ["Dynamic Pricing Wizard", "Automated PDF Quotes", "CRM Lead Intake"],
  },
  {
    title: "Cloud & Database Architecture",
    description:
      "Robust backend infrastructure engineering with Firebase Firestore, MongoDB, REST API development, serverless cloud functions, and automated CI/CD deployments.",
    icon: Layers,
    deliverables: ["RESTful APIs", "Firestore & MongoDB", "Vercel / Cloud Deployments"],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-28 bg-[#080808] text-white relative overflow-hidden">
      {/* Top Border */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* SECTION HEADER */}
        <div className="flex flex-col items-start mb-16 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#FFFF23]/20 bg-[#FFFF23]/5 text-[10px] font-mono uppercase tracking-[0.3em] text-[#FFFF23] mb-4">
            <Sparkles className="w-3 h-3 text-[#FFFF23]" />
            <span>Engineering Capabilities</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-sora font-extrabold tracking-tighter text-white leading-none">
            SERVICES & <span className="gradient-heading-yellow">SOLUTIONS</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-zinc-400 font-light leading-relaxed">
            From initial product architecture to production deployment, delivering comprehensive full-stack solutions.
          </p>
        </div>

        {/* SERVICES GRID */}
        <div className="grid gap-8 md:grid-cols-2">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#141414] p-8 sm:p-10 rounded-[2.5rem] border border-white/10 shadow-2xl hover:border-[#FFFF23]/50 transition-all duration-500 group flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#FFFF23]/10 text-[#FFFF23] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-2xl font-sora font-bold text-white mb-4 group-hover:text-[#FFFF23] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-zinc-400 text-sm sm:text-base leading-relaxed font-light mb-8">
                    {service.description}
                  </p>

                  {/* DELIVERABLES PILLS */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {service.deliverables.map((item) => (
                      <span
                        key={item}
                        className="text-xs font-mono font-semibold text-zinc-300 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-xl"
                      >
                        ✓ {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between text-xs font-mono text-zinc-500">
                  <span>Full Service</span>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1 text-[#FFFF23] hover:underline font-bold"
                  >
                    <span>Inquire Project</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
