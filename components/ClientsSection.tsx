"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { companies } from "@/data/companies";
import { openProject } from "@/lib/openProject";

const partners = companies.filter((c) => c.logo && c.work);

export default function ClientsSection() {
  return (
    <section id="clients" className="py-16 sm:py-24 lg:py-28 relative overflow-hidden bg-[#171717]">
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[400px] pointer-events-none opacity-40"
        style={{
          background: "radial-gradient(ellipse, rgba(37,99,235,0.45) 0%, transparent 70%)",
          filter: "blur(90px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-14"
        >
          <span
            className="inline-block text-[#60A5FA] text-xs tracking-widest uppercase mb-3"
            style={{ fontFamily: "var(--font-code)" }}
          >
            Clients
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-3"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Companies I&apos;ve Built For
          </h2>
          <p
            className="text-white/60 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto"
            style={{ fontFamily: "var(--font-body)" }}
          >
            AI platforms, automation, dashboards and websites delivered across real
            estate, energy, food &amp; beverage and education. Tap any company to see the project.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 sm:gap-5">
          {partners.map((company, i) => {
            const inner = (
              <>
                <div className="h-14 sm:h-16 w-full rounded-lg bg-white flex items-center justify-center px-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={company.logo}
                    alt={company.name}
                    className="max-h-9 sm:max-h-10 w-auto max-w-full object-contain"
                  />
                </div>
                <div className="flex flex-col gap-1.5 flex-1">
                  {company.current && (
                    <span
                      className="self-start inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] tracking-wide uppercase border border-[#60A5FA]/50 text-[#93C5FD] bg-[#2563EB]/15"
                      style={{ fontFamily: "var(--font-code)" }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#60A5FA] animate-pulse" />
                      Current company
                    </span>
                  )}
                  <span
                    className="text-white text-sm sm:text-base font-semibold leading-snug"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {company.name}
                  </span>
                  <span
                    className="text-white/55 text-xs sm:text-sm leading-snug"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {company.work}
                  </span>
                </div>
                <ArrowUpRight
                  size={16}
                  className="absolute top-3 right-3 text-white/0 group-hover:text-white/70 transition-colors"
                />
              </>
            );

            const tileClass =
              (company.current ? "ring-1 ring-[#2563EB]/70 " : "") +
              "group relative h-full w-full text-left rounded-xl p-3 sm:p-4 flex flex-col gap-3 sm:gap-4 border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] hover:border-[#2563EB]/60 transition-all duration-300";

            return (
              <motion.div
                key={company.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                viewport={{ once: true }}
                className="w-[calc(50%-6px)] sm:w-[calc(50%-10px)] lg:w-[calc(25%-15px)]"
              >
                {company.projectId ? (
                  <button onClick={() => openProject(company.projectId!)} className={tileClass}>
                    {inner}
                  </button>
                ) : (
                  <a href={company.url} target="_blank" rel="noopener noreferrer" className={tileClass}>
                    {inner}
                  </a>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
