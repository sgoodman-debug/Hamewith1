"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="relative bg-[#faf9f7] editorial-spacing overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 left-0 w-1/3 h-full bg-[#f5f3f0] -z-0" />
      
      <div className="relative z-10 section-padding max-w-[1600px] mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left Column - Section Label */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            className="lg:col-span-3"
          >
            <div className="lg:sticky lg:top-32">
              <span className="text-xs tracking-[0.3em] uppercase text-[#9ca18a] font-medium">
                About
              </span>
              <div className="w-12 h-px bg-[#9ca18a] mt-4" />
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <div className="lg:col-span-9 space-y-16">
            {/* Main Statement */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#1a2744] leading-tight max-w-4xl">
                Rooted in the old Scots word meaning 
                <span className="italic text-[#9ca18a]"> &ldquo;homeward bound,&rdquo; </span>
                Hamewith stands for more than just placements.
              </h2>
            </motion.div>

            {/* Two Column Content */}
            <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
                className="space-y-6"
              >
                <p className="text-[#1a2744]/70 leading-relaxed">
                  We build careers and companies where people truly belong. In traditionally rigid sectors—construction, real estate, legal, strata, and property development—we stand apart, leading with emotional intelligence, insight, and alignment.
                </p>
                <p className="text-[#1a2744]/70 leading-relaxed">
                  Our work is grounded in trusted advice, real value, and care-fuelled professionalism. We don&apos;t chase. We attract. We invite the right people, at the right moment, in the right way.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                className="space-y-6"
              >
                <p className="text-[#1a2744]/70 leading-relaxed">
                  Hamewith is rewriting what professional success can look like. We&apos;re building an inclusive, uplifting work culture for professionals who can&apos;t access the traditional 9-5—especially working mothers re-entering the workforce.
                </p>
                <p className="text-[#1a2744]/70 leading-relaxed">
                  Our mission is simple and powerful: to ensure women don&apos;t have to choose between career, care, and wellbeing—they can have all three.
                </p>
              </motion.div>
            </div>

            {/* Disruption Statement */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              className="relative bg-[#1a2744] p-10 md:p-12 lg:p-16"
            >
              <div className="absolute top-0 right-0 w-32 h-32 border-t border-r border-[#9ca18a]/20" />
              <div className="absolute bottom-0 left-0 w-32 h-32 border-b border-l border-[#9ca18a]/20" />
              
              <blockquote className="font-serif text-2xl md:text-3xl lg:text-4xl text-[#faf9f7] leading-relaxed italic max-w-3xl">
                &ldquo;This is not a boutique brand pretending to be big. This is real infrastructure, intentionally designed.&rdquo;
              </blockquote>
              
              <div className="flex items-center gap-4 mt-8">
                <div className="w-8 h-px bg-[#9ca18a]" />
                <span className="text-sm text-[#faf9f7]/60 tracking-wide">Built to Scale</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
