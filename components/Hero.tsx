"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#faf9f7]">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.03 }}
          transition={{ duration: 1.5 }}
          className="absolute top-0 right-0 w-[60vw] h-[60vw] bg-[#1a2744] rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.05 }}
          transition={{ duration: 1.5, delay: 0.3 }}
          className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-[#9ca18a] rounded-full blur-3xl transform -translate-x-1/3 translate-y-1/3"
        />
      </div>

      {/* Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `linear-gradient(#1a2744 1px, transparent 1px), linear-gradient(90deg, #1a2744 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Content */}
      <div className="relative z-10 section-padding w-full max-w-[1600px] mx-auto">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-screen py-32">
          {/* Left Column - Main Headline */}
          <div className="lg:col-span-7 xl:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className="space-y-8"
            >
              {/* Eyebrow */}
              <div className="flex items-center gap-4">
                <span className="w-12 h-px bg-[#9ca18a]" />
                <span className="text-xs tracking-[0.3em] uppercase text-[#9ca18a] font-medium">
                  Purpose-Led Recruitment
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl text-[#1a2744] leading-[0.95] tracking-tight">
                Toward
                <br />
                <span className="italic text-[#9ca18a]">Home</span>
              </h1>

              {/* Subheadline */}
              <p className="text-lg md:text-xl text-[#1a2744]/70 max-w-lg leading-relaxed font-light">
                A female-founded recruitment brand redefining how talent connects with purpose. 
                We build careers and companies where people truly belong.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#1a2744] text-[#faf9f7] text-sm tracking-wide hover:bg-[#243352] transition-all duration-300 group"
                >
                  Start a Conversation
                  <span className="w-4 h-px bg-[#faf9f7]/50 group-hover:w-8 transition-all duration-300" />
                </a>
                <a
                  href="#about"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 border border-[#1a2744]/20 text-[#1a2744] text-sm tracking-wide hover:border-[#1a2744] hover:bg-[#1a2744]/5 transition-all duration-300"
                >
                  Discover Our Approach
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Editorial Element */}
          <div className="lg:col-span-5 xl:col-span-6 hidden lg:block">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              className="relative"
            >
              {/* Quote Card */}
              <div className="relative bg-white p-10 md:p-12 shadow-xl shadow-[#1a2744]/5 border border-[#e8e4df]">
                <div className="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-[#9ca18a]" />
                <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-2 border-r-2 border-[#9ca18a]" />
                
                <blockquote className="font-serif text-2xl md:text-3xl text-[#1a2744] leading-relaxed italic mb-6">
                  &ldquo;We don&apos;t work with everyone. We say no—often. Because alignment matters more than volume.&rdquo;
                </blockquote>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-px bg-[#9ca18a]" />
                  <div>
                    <p className="text-sm font-medium text-[#1a2744]">The Hamewith Standard</p>
                    <p className="text-xs text-[#1a2744]/50 tracking-wide">Selective by Design</p>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="grid grid-cols-3 gap-6 mt-8"
              >
                {[
                  { value: "5+", label: "Industries" },
                  { value: "98%", label: "Retention Rate" },
                  { value: "∞", label: "Possibilities" },
                ].map((stat, index) => (
                  <div key={index} className="text-center">
                    <p className="font-serif text-3xl md:text-4xl text-[#1a2744]">{stat.value}</p>
                    <p className="text-xs tracking-wide text-[#1a2744]/50 uppercase mt-1">{stat.label}</p>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-[#1a2744]/40 hover:text-[#1a2744] transition-colors duration-300"
        >
          <span className="text-xs tracking-[0.2em] uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={16} />
          </motion.div>
        </a>
      </motion.div>
    </section>
  );
}
