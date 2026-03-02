"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowRight, MapPin, Mail, Clock } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    role: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formState);
  };

  return (
    <section id="contact" ref={ref} className="relative bg-[#1a2744] editorial-spacing overflow-hidden">
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(#faf9f7 1px, transparent 1px), linear-gradient(90deg, #faf9f7 1px, transparent 1px)`,
          backgroundSize: '100px 100px'
        }}
      />

      <div className="relative z-10 section-padding max-w-[1600px] mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left Column - Info */}
          <div className="lg:col-span-5 space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <span className="text-xs tracking-[0.3em] uppercase text-[#9ca18a] font-medium">
                Contact
              </span>
              <div className="w-12 h-px bg-[#9ca18a] mt-4" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              className="space-y-6"
            >
              <h2 className="font-serif text-4xl md:text-5xl text-[#faf9f7] leading-tight">
                Ready to find your
                <span className="italic text-[#9ca18a]"> home?</span>
              </h2>
              <p className="text-[#faf9f7]/60 leading-relaxed max-w-md">
                We partner with decision-makers who want sharp results without recruitment noise. Tell us what you&apos;re looking for, and we&apos;ll be in touch.
              </p>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
              className="space-y-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 border border-[#9ca18a]/30 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-[#9ca18a]" />
                </div>
                <div>
                  <p className="text-sm text-[#faf9f7]/50 mb-1">Location</p>
                  <p className="text-[#faf9f7]">Brisbane, Australia</p>
                  <p className="text-sm text-[#faf9f7]/40 mt-1">Serving clients nationally</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 border border-[#9ca18a]/30 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 text-[#9ca18a]" />
                </div>
                <div>
                  <p className="text-sm text-[#faf9f7]/50 mb-1">Email</p>
                  <p className="text-[#faf9f7]">hello@hamewith.com.au</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 border border-[#9ca18a]/30 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4 text-[#9ca18a]" />
                </div>
                <div>
                  <p className="text-sm text-[#faf9f7]/50 mb-1">Response Time</p>
                  <p className="text-[#faf9f7]">Within 24 hours</p>
                </div>
              </div>
            </motion.div>

            {/* Scarcity Note */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className="bg-[#243352] p-6 border-l-2 border-[#9ca18a]"
            >
              <p className="text-sm text-[#faf9f7]/80 leading-relaxed">
                <span className="text-[#9ca18a]">Limited intake:</span> We maintain a selective client roster to ensure every partnership receives our full attention and expertise.
              </p>
            </motion.div>
          </div>

          {/* Right Column - Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="bg-[#243352] p-8 md:p-12 lg:p-16">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <label className="text-xs tracking-[0.2em] uppercase text-[#faf9f7]/50">
                    Name
                  </label>
                  <input
                    type="text"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full bg-transparent border-b border-[#faf9f7]/20 py-3 text-[#faf9f7] placeholder:text-[#faf9f7]/30 focus:border-[#9ca18a] focus:outline-none transition-colors duration-300"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs tracking-[0.2em] uppercase text-[#faf9f7]/50">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full bg-transparent border-b border-[#faf9f7]/20 py-3 text-[#faf9f7] placeholder:text-[#faf9f7]/30 focus:border-[#9ca18a] focus:outline-none transition-colors duration-300"
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <label className="text-xs tracking-[0.2em] uppercase text-[#faf9f7]/50">
                    Company
                  </label>
                  <input
                    type="text"
                    value={formState.company}
                    onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                    className="w-full bg-transparent border-b border-[#faf9f7]/20 py-3 text-[#faf9f7] placeholder:text-[#faf9f7]/30 focus:border-[#9ca18a] focus:outline-none transition-colors duration-300"
                    placeholder="Company name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs tracking-[0.2em] uppercase text-[#faf9f7]/50">
                    I am a
                  </label>
                  <select
                    value={formState.role}
                    onChange={(e) => setFormState({ ...formState, role: e.target.value })}
                    className="w-full bg-transparent border-b border-[#faf9f7]/20 py-3 text-[#faf9f7] focus:border-[#9ca18a] focus:outline-none transition-colors duration-300"
                  >
                    <option value="" className="bg-[#243352]">Select an option</option>
                    <option value="employer" className="bg-[#243352]">Employer / Hiring Manager</option>
                    <option value="candidate" className="bg-[#243352]">Candidate / Job Seeker</option>
                    <option value="other" className="bg-[#243352]">Other</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2 mb-8">
                <label className="text-xs tracking-[0.2em] uppercase text-[#faf9f7]/50">
                  Message
                </label>
                <textarea
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  rows={4}
                  className="w-full bg-transparent border-b border-[#faf9f7]/20 py-3 text-[#faf9f7] placeholder:text-[#faf9f7]/30 focus:border-[#9ca18a] focus:outline-none transition-colors duration-300 resize-none"
                  placeholder="Tell us what you're looking for..."
                  required
                />
              </div>

              <button
                type="submit"
                className="group inline-flex items-center gap-3 bg-[#9ca18a] text-[#1a2744] px-8 py-4 text-sm tracking-wide font-medium hover:bg-[#b5b9a6] transition-all duration-300"
              >
                Send Message
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </button>

              <p className="text-xs text-[#faf9f7]/40 mt-6">
                By submitting this form, you agree to our commitment to discretion and professional courtesy.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
