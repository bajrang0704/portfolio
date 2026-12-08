"use client";

import { motion } from "framer-motion";
import {
  Bot,
  FileCheck2,
  FileSearch,
  ChartColumn,
  Globe,
  Presentation,
  ArrowUpRight,
} from "lucide-react";
import { services, type Service } from "@/data/services";
import { openProject } from "@/lib/openProject";

const icons: Record<Service["icon"], typeof Bot> = {
  bot: Bot,
  file: FileCheck2,
  search: FileSearch,
  chart: ChartColumn,
  globe: Globe,
  teach: Presentation,
};

export default function ServicesSection() {
  return (
    <section id="services" className="py-16 sm:py-24 lg:py-32 relative bg-[#FFFFFF]">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2
            className="text-4xl lg:text-5xl font-black text-[#171717] mb-3"
            style={{ fontFamily: "var(--font-display)" }}
          >
            What I Can Build for You
          </h2>
          <p
            className="text-[#6B7280] text-base lg:text-lg max-w-2xl mx-auto"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Every service below is backed by work I&apos;ve delivered for real clients.
            Click a client to see the project.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = icons[service.icon];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                viewport={{ once: true }}
                className="glass-card gradient-top-border relative rounded-xl p-6 flex flex-col gap-4 hover:shadow-md transition-shadow"
              >
                <div className="w-11 h-11 rounded-xl border border-[#2563EB]/25 bg-[#2563EB]/8 flex items-center justify-center text-[#2563EB]">
                  <Icon size={20} />
                </div>
                <h3
                  className="text-lg font-bold text-[#171717] leading-snug"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {service.title}
                </h3>
                <p
                  className="text-[#171717]/65 text-sm leading-relaxed flex-1"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {service.description}
                </p>
                <div className="pt-3 border-t border-[#171717]/8">
                  <span
                    className="block text-[10px] tracking-widest uppercase text-[#171717]/40 mb-2"
                    style={{ fontFamily: "var(--font-code)" }}
                  >
                    Delivered for
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {service.proof.map((p) => (
                      <button
                        key={p.label}
                        onClick={() => openProject(p.projectId)}
                        className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs border border-[#171717]/12 text-[#171717]/70 hover:border-[#2563EB]/50 hover:text-[#2563EB] transition-all"
                        style={{ fontFamily: "var(--font-body)" }}
                      >
                        {p.label}
                        <ArrowUpRight size={11} />
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
