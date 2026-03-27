
"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const navLinks = [
  { name: "Accueil", href: "#accueil" },
  { name: "Publicité", href: "#publicite" },
  { name: "Vidéo", href: "#video" },
  { name: "Services", href: "#services" },
  { name: "Portfolio", href: "#portfolio" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const logo = PlaceHolderImages.find(img => img.id === "main-logo");

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 px-4 py-3 sm:px-6",
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-md border-b"
          : "bg-transparent"
      )}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-14 h-14 rounded-xl overflow-hidden border-2 border-primary group-hover:scale-105 transition-all duration-300 bg-white shadow-lg flex items-center justify-center">
            {logo && (
              <Image 
                src={logo.imageUrl} 
                alt="Logo MMCS" 
                fill 
                className="object-contain p-1"
                priority
              />
            )}
          </div>
          <div className="flex flex-col">
            <span className="font-headline font-black text-lg tracking-tighter leading-none uppercase text-primary">
              MAIGA MULTI
            </span>
            <span className="font-headline font-bold text-sm tracking-tighter leading-none uppercase text-foreground">
              CREATOR SERVICE
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-semibold hover:text-primary transition-colors tracking-wide"
            >
              {link.name}
            </Link>
          ))}
          <Button asChild size="sm" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-bold rounded-full px-6">
            <Link href="#contact">Contact</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-background border-b shadow-2xl md:hidden animate-in slide-in-from-top duration-300">
          <div className="flex flex-col p-8 gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-xl font-bold py-2 hover:text-primary transition-colors border-b last:border-0 border-muted"
              >
                {link.name}
              </Link>
            ))}
            <Button asChild size="lg" className="w-full mt-4 bg-secondary text-secondary-foreground font-bold rounded-xl" onClick={() => setIsOpen(false)}>
              <Link href="#contact" className="text-center w-full block">Parlons de votre projet</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
