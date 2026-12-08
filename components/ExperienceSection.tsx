"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Award } from "lucide-react";
import { roles, education, certifications } from "@/data/experience";

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-16 sm:py-24 lg:py-32 relative bg-[#F5F5F5]">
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
            Experience &amp; Education
          </h2>
          <div className="h-1 w-16 rounded-full mx-auto" style={{ background: "#2563EB" }} />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left — work timeline */}
          <div className="lg:col-span-3">
            <SubHeading icon={<Briefcase size={16} />}>Work</SubHeading>
            <ol className="relative border-l border-[#171717]/10 ml-2 space-y-8">
              {roles.map((role, i) => (
                <motion.li
                  key={role.title + (role.org ?? "")}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
                  viewport={{ once: true }}
                  className="pl-6 relative"
                >
                  <span
                    className={`absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full ${i === 0 ? "ring-4 ring-[#2563EB]/20" : ""}`}
                    style={{ background: "#2563EB" }}
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3
                      className="text-lg font-bold text-[#171717]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {role.title}
                      {role.org && (
                        <span className="text-[#2563EB] font-semibold"> · {role.org}</span>
                      )}
                    </h3>
                    {role.period && (
                      <span
                        className="text-xs text-[#6B7280] whitespace-nowrap"
                        style={{ fontFamily: "var(--font-code)" }}
                      >
                        {role.period}
                      </span>
                    )}
                  </div>
                  {role.location && (
                    <p
                      className="text-xs text-[#6B7280] mt-0.5"
                      style={{ fontFamily: "var(--font-code)" }}
                    >
                      {role.location}
                    </p>
                  )}
                  <ul className="mt-3 space-y-2">
                    {role.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-3">
                        <span className="mt-2 w-1 h-1 rounded-full shrink-0 bg-[#171717]/40" />
                        <span
                          className="text-[#171717]/70 text-sm leading-relaxed"
                          style={{ fontFamily: "var(--font-body)" }}
                        >
                          {pt}
                        </span>
                      </li>
                    ))}
                  </ul>
                </motion.li>
              ))}
            </ol>
          </div>

          {/* Right — education & certifications */}
          <div className="lg:col-span-2 flex flex-col gap-10">
          <div>
            <SubHeading icon={<GraduationCap size={16} />}>Education</SubHeading>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              viewport={{ once: true }}
              className="glass-card gradient-top-border relative rounded-xl p-6"
            >
              <h3
                className="text-base font-bold text-[#171717]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {education.degree}
              </h3>
              <p
                className="text-[#171717]/65 text-sm mt-1"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {education.school}
              </p>
              <div
                className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-xs text-[#6B7280]"
                style={{ fontFamily: "var(--font-code)" }}
              >
                <span>{education.period}</span>
                <span>{education.grade}</span>
              </div>
            </motion.div>
          </div>

          <div>
            <SubHeading icon={<Award size={16} />}>Certifications</SubHeading>
            <ul className="space-y-3">
              {certifications.map((cert, i) => (
                <motion.li
                  key={cert.name}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
                  viewport={{ once: true }}
                  className="glass-card rounded-xl px-5 py-3.5 flex items-center justify-between gap-4"
                >
                  <span
                    className="text-sm font-semibold text-[#171717]"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {cert.name}
                  </span>
                  <span
                    className="text-xs text-[#6B7280] whitespace-nowrap"
                    style={{ fontFamily: "var(--font-code)" }}
                  >
                    {cert.issuer}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SubHeading({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <h3
      className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#171717]/45 mb-6"
      style={{ fontFamily: "var(--font-body)" }}
    >
      <span className="text-[#2563EB]">{icon}</span>
      {children}
    </h3>
  );
}
