"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Container from "@/components/ui/Container";

const navigation = [
  {
    label: "Experience",
    href: "#experience",
    external: false,
  },
  {
    label: "Projects",
    href: "#projects",
    external: false,
  },
  {
    label: "Résumé",
    href: "/documents/Charlie_Thao_Resume.docx.pdf",
    external: true,
  },
  {
    label: "Contact",
    href: "mailto:cthao309@gmail.com",
    external: true,
  },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="w-full bg-background">
      <Container>
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3"
            onClick={() => setIsMenuOpen(false)}
          >
            <span className="text-3xl font-black tracking-[-0.12em]">CT</span>

            <span className="text-xl font-bold tracking-tight">
              Charlie Thao
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.label === "Résumé" ? "_blank" : undefined}
                rel={
                  item.label === "Résumé" ? "noopener noreferrer" : undefined
                }
                className="flex items-center gap-1 text-base font-semibold hover:text-primary"
              >
                {item.label}

                {item.external && <ArrowUpRight size={17} strokeWidth={2.5} />}
              </a>
            ))}
          </nav>

          {/* Mobile navigation button */}
          <button
            type="button"
            className="p-2 hover:text-primary md:hidden"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile navigation */}
        {isMenuOpen && (
          <nav
            id="mobile-navigation"
            className="flex flex-col gap-5 border-t border-border py-6 md:hidden"
          >
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.label === "Résumé" ? "_blank" : undefined}
                rel={
                  item.label === "Résumé" ? "noopener noreferrer" : undefined
                }
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-1 text-lg font-semibold hover:text-primary"
              >
                {item.label}

                {item.external && <ArrowUpRight size={18} strokeWidth={2.5} />}
              </a>
            ))}
          </nav>
        )}
      </Container>
    </header>
  );
}
