"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";
import { education, certifications } from "@/data/education";

export default function EducationSection() {
  return (
    <section id="education" className="py-16 sm:py-24 lg:py-32 relative bg-[#F5F5F5]">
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
            Education
          </h2>
          <div className="h-1 w-16 rounded-full mx-auto" style={{ background: "#2563EB" }} />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
          <div>
            <SubHeading icon={<GraduationCap size={16} />}>Degree</SubHeading>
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
