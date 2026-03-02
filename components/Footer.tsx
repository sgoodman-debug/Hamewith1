"use client";

import { motion } from "framer-motion";
import { Linkedin, Instagram, Mail } from "lucide-react";

const footerLinks = [
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Values", href: "#values" },
      { label: "Philosophy", href: "#philosophy" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "Construction", href: "#industries" },
      { label: "Legal", href: "#industries" },
      { label: "Real Estate", href: "#industries" },
      { label: "Strata", href: "#industries" },
    ],
  },
  {
    title: "Divisions",
    links: [
      { label: "Hamewith Legal", href: "#" },
      { label: "Hamewith Projects", href: "#" },
      { label: "Hamewith Executive", href: "#" },
      { label: "Hamewith Flex", href: "#" },
    ],
  },
];

const socialLinks = [
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Mail, href: "mailto:hello@hamewith.com.au", label: "Email" },
];

export default function Footer() {
  return (
    <footer className="bg-[#faf9f7] border-t border-[#e8e4df]">
      {/* Main Footer */}
      <div className="section-padding max-w-[1600px] mx-auto py-16 md:py-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 border border-[#1a2744] flex items-center justify-center">
                <span className="font-serif text-xl tracking-wider text-[#1a2744]">
                  HW
                </span>
              </div>
              <span className="font-serif text-2xl tracking-wide text-[#1a2744]">
                Hamewith
              </span>
            </div>
            
            <p className="text-[#1a2744]/60 leading-relaxed max-w-sm">
              A female-founded, values-led recruitment brand redefining how talent connects with purpose.
            </p>

            <div className="flex items-center gap-4 pt-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 border border-[#1a2744]/20 flex items-center justify-center text-[#1a2744]/60 hover:border-[#1a2744] hover:text-[#1a2744] transition-all duration-300"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-8">
            <div className="grid sm:grid-cols-3 gap-8">
              {footerLinks.map((column) => (
                <div key={column.title}>
                  <h4 className="text-xs tracking-[0.2em] uppercase text-[#9ca18a] font-medium mb-6">
                    {column.title}
                  </h4>
                  <ul className="space-y-3">
                    {column.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="text-[#1a2744]/70 hover:text-[#1a2744] transition-colors duration-300 text-sm"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#e8e4df]">
        <div className="section-padding max-w-[1600px] mx-auto py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-[#1a2744]/40">
              © {new Date().getFullYear()} Hamewith. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-xs text-[#1a2744]/40 hover:text-[#1a2744] transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-xs text-[#1a2744]/40 hover:text-[#1a2744] transition-colors duration-300">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Brand Statement Bar */}
      <div className="bg-[#1a2744] py-4">
        <div className="section-padding max-w-[1600px] mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-center">
            <span className="text-xs tracking-[0.3em] uppercase text-[#9ca18a]">
              Toward Home
            </span>
            <span className="hidden md:block w-1 h-1 bg-[#9ca18a]" />
            <span className="text-xs tracking-wide text-[#faf9f7]/60">
              The recruitment firm people pursue
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
