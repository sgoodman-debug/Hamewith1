"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Building2, Scale, Home, Building, Hammer, Users } from "lucide-react";

const industries = [
  {
    icon: Hammer,
    title: "Construction",
    roles: ["Contract Administrators", "Project Managers", "Site Managers", "Commercial Managers", "Construction Managers"],
    description: "Connecting skilled professionals with projects that shape skylines and communities.",
  },
  {
    icon: Scale,
    title: "Legal",
    roles: ["Legal Secretaries", "Practice Administrators", "Paralegals"],
    description: "Precision-matched talent for firms where expertise and discretion are paramount.",
  },
  {
    icon: Home,
    title: "Real Estate",
    roles: ["Property Managers", "Leasing Executives", "Senior Administrators"],
    description: "Professionals who understand that property is ultimately about people.",
  },
  {
    icon: Building,
    title: "Strata",
    roles: ["Executive Assistants", "Area Leaders", "Strata Managers", "Admin", "Talent Operations"],
    description: "Specialists who navigate complexity with grace and governance expertise.",
  },
  {
    icon: Building2,
    title: "Property Development",
    roles: ["Project Coordinators", "Development Managers"],
    description: "Visionaries who transform concepts into landmarks and communities.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1] as const,
    },
  },
};

export default function Industries() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="industries" ref={ref} className="relative bg-[#1a2744] editorial-spacing overflow-hidden">
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#faf9f7 1px, transparent 1px), linear-gradient(90deg, #faf9f7 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }}
      />

      <div className="relative z-10 section-padding max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            className="lg:col-span-4"
          >
            <span className="text-xs tracking-[0.3em] uppercase text-[#9ca18a] font-medium">
              Industries
            </span>
            <div className="w-12 h-px bg-[#9ca18a] mt-4" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
            className="lg:col-span-8"
          >
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#faf9f7] leading-tight max-w-3xl">
              We operate where performance matters and reputations travel fast.
            </h2>
          </motion.div>
        </div>

        {/* Industries Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#faf9f7]/10"
        >
          {industries.map((industry, index) => (
            <motion.div
              key={industry.title}
              variants={itemVariants}
              className="group bg-[#1a2744] p-8 md:p-10 hover:bg-[#243352] transition-all duration-500"
            >
              {/* Icon */}
              <div className="w-12 h-12 border border-[#9ca18a]/30 flex items-center justify-center mb-6 group-hover:border-[#9ca18a] transition-colors duration-300">
                <industry.icon className="w-5 h-5 text-[#9ca18a]" />
              </div>

              {/* Title */}
              <h3 className="font-serif text-2xl text-[#faf9f7] mb-4">
                {industry.title}
              </h3>

              {/* Description */}
              <p className="text-[#faf9f7]/60 text-sm leading-relaxed mb-6">
                {industry.description}
              </p>

              {/* Roles */}
              <div className="space-y-2">
                {industry.roles.map((role, roleIndex) => (
                  <div key={roleIndex} className="flex items-center gap-3">
                    <span className="w-1 h-1 bg-[#9ca18a]" />
                    <span className="text-xs text-[#faf9f7]/50 tracking-wide">{role}</span>
                  </div>
                ))}
              </div>

              {/* Hover Accent */}
              <div className="mt-8 pt-6 border-t border-[#faf9f7]/10">
                <span className="text-xs text-[#9ca18a] tracking-wide opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Explore Opportunities →
                </span>
              </div>
            </motion.div>
          ))}

          {/* CTA Card */}
          <motion.div
            variants={itemVariants}
            className="group bg-[#9ca18a] p-8 md:p-10 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 border border-[#1a2744]/20 flex items-center justify-center mb-6">
                <Users className="w-5 h-5 text-[#1a2744]" />
              </div>
              <h3 className="font-serif text-2xl text-[#1a2744] mb-4">
                Your Industry?
              </h3>
              <p className="text-[#1a2744]/70 text-sm leading-relaxed">
                We partner directly with decision-makers who want sharp results without recruitment noise, churn, or volume-driven behaviour.
              </p>
            </div>
            
            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 text-sm text-[#1a2744] font-medium hover:gap-4 transition-all duration-300"
            >
              Let&apos;s Talk
              <span>→</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          className="mt-16 flex items-center justify-center gap-4 text-center"
        >
          <span className="w-8 h-px bg-[#9ca18a]/30" />
          <span className="text-sm text-[#faf9f7]/40 tracking-wide">
            Hamewith Legal • Hamewith Projects • Hamewith Executive • Hamewith Flex
          </span>
          <span className="w-8 h-px bg-[#9ca18a]/30" />
        </motion.div>
      </div>
    </section>
  );
}
