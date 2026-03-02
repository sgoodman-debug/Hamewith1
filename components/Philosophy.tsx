"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const principles = [
  {
    title: "Selective by Design",
    content: "We don't work with everyone. We say no—often. Because alignment matters more than volume. Our clients and candidates know that being chosen by Hamewith means something."
  },
  {
    title: "Standards Over Speed",
    content: "In an industry obsessed with filling seats, we obsess over fit. We move with purpose, not haste. Every placement is a reflection of our reputation."
  },
  {
    title: "Care is Non-Negotiable",
    content: "We believe that when people feel safe, seen, and respected, performance follows. This isn't recruitment as usual. This is recruitment with humanity."
  },
];

export default function Philosophy() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="philosophy" ref={ref} className="relative bg-[#faf9f7] overflow-hidden">
      {/* Top Section - Light Background */}
      <div className="section-padding max-w-[1600px] mx-auto py-24 md:py-32">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left Column - Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            className="lg:col-span-4"
          >
            <span className="text-xs tracking-[0.3em] uppercase text-[#9ca18a] font-medium">
              Philosophy
            </span>
            <div className="w-12 h-px bg-[#9ca18a] mt-4" />
          </motion.div>

          {/* Right Column - Main Statement */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
            className="lg:col-span-8 space-y-6"
          >
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#1a2744] leading-[1.1]">
              We disrupt by raising the bar.
            </h2>
            <p className="text-xl text-[#1a2744]/70 leading-relaxed max-w-2xl">
              We don&apos;t demand change. We&apos;re already enacting it. This is recruitment with standards—and the confidence to enforce them.
            </p>
          </motion.div>
        </div>

        {/* Principles List */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="mt-16 lg:mt-24 lg:ml-[33.333%] max-w-3xl"
        >
          {principles.map((principle, index) => (
            <div 
              key={principle.title}
              className="group py-8 border-t border-[#1a2744]/10 first:border-t-0"
            >
              <div className="grid md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-4">
                  <h3 className="font-serif text-xl text-[#1a2744] group-hover:text-[#9ca18a] transition-colors duration-300">
                    {principle.title}
                  </h3>
                </div>
                <div className="md:col-span-8">
                  <p className="text-[#1a2744]/60 leading-relaxed">
                    {principle.content}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Dark Quote Section */}
      <div className="bg-[#1a2744]">
        <div className="section-padding max-w-[1600px] mx-auto py-20 md:py-28">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Quote */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className="lg:col-span-7"
            >
              <div className="flex gap-2 mb-8">
                <span className="w-8 h-px bg-[#9ca18a]" />
                <span className="w-4 h-px bg-[#9ca18a]/50" />
                <span className="w-2 h-px bg-[#9ca18a]/25" />
              </div>

              <blockquote className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#faf9f7] leading-tight italic">
                &ldquo;Hamewith is the recruitment firm people pursue—because standards are clear, outcomes are strong, and care is non-negotiable.&rdquo;
              </blockquote>

              <div className="w-16 h-px bg-[#9ca18a] mt-8" />
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              className="lg:col-span-5 lg:pl-12"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between py-4 border-b border-[#faf9f7]/10">
                  <span className="text-sm text-[#faf9f7]/50">Our Position</span>
                  <span className="text-sm text-[#faf9f7]">Selective Partner</span>
                </div>
                <div className="flex items-center justify-between py-4 border-b border-[#faf9f7]/10">
                  <span className="text-sm text-[#faf9f7]/50">Our Approach</span>
                  <span className="text-sm text-[#faf9f7]">Alignment First</span>
                </div>
                <div className="flex items-center justify-between py-4 border-b border-[#faf9f7]/10">
                  <span className="text-sm text-[#faf9f7]/50">Our Promise</span>
                  <span className="text-sm text-[#faf9f7]">Care-Fuelled</span>
                </div>
              </div>

              <a
                href="#contact"
                className="inline-flex items-center gap-3 text-[#faf9f7] text-sm tracking-wide mt-10 group"
              >
                <span className="w-8 h-px bg-[#9ca18a] group-hover:w-12 transition-all duration-300" />
                Begin the Conversation
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Stats Bar */}
      <div className="border-t border-[#e8e4df]">
        <div className="section-padding max-w-[1600px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="grid grid-cols-2 md:grid-cols-4"
          >
            {[
              { label: "Founded By", value: "Women" },
              { label: "Culture", value: "Values-Led" },
              { label: "Standard", value: "Non-Negotiable" },
              { label: "Growth", value: "Intentional" },
            ].map((stat, index) => (
              <div 
                key={index} 
                className={`p-6 md:p-8 text-center ${index < 3 ? 'border-r border-[#e8e4df]' : ''} ${index < 2 ? 'border-b md:border-b-0 border-[#e8e4df]' : ''}`}
              >
                <p className="text-xs tracking-[0.2em] uppercase text-[#9ca18a] mb-2">{stat.label}</p>
                <p className="font-serif text-xl text-[#1a2744]">{stat.value}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
