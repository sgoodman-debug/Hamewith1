"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Search, Heart, Users2, Compass } from "lucide-react";

const values = [
  {
    icon: Search,
    title: "Curiosity",
    subtitle: "Staying Open",
    description: "We remain adaptable and driven to explore beyond the obvious. Every placement begins with genuine inquiry—into your culture, your challenges, your ambitions.",
    quote: "The best solutions are rarely the first ones."
  },
  {
    icon: Heart,
    title: "Compassion",
    subtitle: "Leading with Empathy",
    description: "We lead with empathy, understanding, and emotional intelligence. In traditionally rigid sectors, we bring humanity to every interaction.",
    quote: "Care is not a weakness—it's a competitive advantage."
  },
  {
    icon: Users2,
    title: "Connection",
    subtitle: "Real Relationships",
    description: "We value real relationships over transactions. Every introduction is intentional. Every match is considered. We're building networks that last.",
    quote: "Transactions end. Relationships compound."
  },
  {
    icon: Compass,
    title: "Courage",
    subtitle: "Bold in Vision",
    description: "We're bold in voice, vision, and action. We say no when others say yes. We challenge conventions and advocate for what's right, not what's easy.",
    quote: "We don't follow the industry. We raise it."
  },
];

export default function Values() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="values" ref={ref} className="relative bg-[#f5f3f0] editorial-spacing overflow-hidden">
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
              Core Values
            </span>
            <div className="w-12 h-px bg-[#9ca18a] mt-4" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
            className="lg:col-span-8"
          >
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#1a2744] leading-tight max-w-3xl">
              At the heart of Hamewith are our four guiding pillars.
            </h2>
          </motion.div>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 + 0.2, ease: [0.25, 0.1, 0.25, 1] }}
              className="group relative bg-white p-8 md:p-12 border border-[#e8e4df] hover:border-[#9ca18a] transition-all duration-500 hover-lift"
            >
              {/* Number */}
              <span className="absolute top-6 right-6 font-serif text-6xl text-[#1a2744]/5 group-hover:text-[#9ca18a]/10 transition-colors duration-500">
                0{index + 1}
              </span>

              {/* Icon */}
              <div className="w-14 h-14 bg-[#1a2744] flex items-center justify-center mb-8 group-hover:bg-[#9ca18a] transition-colors duration-500">
                <value.icon className="w-6 h-6 text-[#faf9f7]" />
              </div>

              {/* Content */}
              <div className="space-y-4">
                <div>
                  <span className="text-xs tracking-[0.2em] uppercase text-[#9ca18a]">
                    {value.subtitle}
                  </span>
                  <h3 className="font-serif text-3xl text-[#1a2744] mt-2">
                    {value.title}
                  </h3>
                </div>

                <p className="text-[#1a2744]/70 leading-relaxed">
                  {value.description}
                </p>

                <blockquote className="font-serif text-lg text-[#1a2744]/50 italic pt-4 border-t border-[#e8e4df]">
                  &ldquo;{value.quote}&rdquo;
                </blockquote>
              </div>

              {/* Corner Accent */}
              <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-transparent group-hover:border-[#9ca18a] transition-colors duration-500" />
            </motion.div>
          ))}
        </div>

        {/* Bottom Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          className="mt-20 text-center"
        >
          <p className="font-serif text-2xl md:text-3xl text-[#1a2744] italic max-w-2xl mx-auto">
            &ldquo;This is a brand that takes its pick.&rdquo;
          </p>
        </motion.div>
      </div>
    </section>
  );
}
