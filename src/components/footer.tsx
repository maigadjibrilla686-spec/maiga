
"use client";

import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const logo = PlaceHolderImages.find(img => img.id === "main-logo");

  return (
    <footer className="bg-card pt-20 pb-10 border-t">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="relative w-12 h-12 rounded-lg overflow-hidden border-2 border-primary bg-white">
                {logo && (
                  <Image 
                    src={logo.imageUrl} 
                    alt="Logo MMCS" 
                    fill 
                    className="object-contain p-1"
                  />
                )}
              </div>
              <div className="flex flex-col">
                <span className="font-headline font-bold text-lg tracking-tight leading-none text-primary uppercase">
                  MAIGA MULTI
                </span>
                <span className="text-[10px] uppercase tracking-widest font-medium text-muted-foreground">
                  CREATOR SERVICE
                </span>
              </div>
            </Link>
            <p className="text-muted-foreground font-body leading-relaxed">
              MAIGA MULTI CREATOR SERVICE : L’excellence créative au service de votre communication visuelle et publicitaire à Bamako.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-all">
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-headline font-bold text-lg mb-6">Liens Rapides</h4>
            <ul className="space-y-4">
              <li><Link href="#accueil" className="text-muted-foreground hover:text-primary transition-colors">Accueil</Link></li>
              <li><Link href="#publicite" className="text-muted-foreground hover:text-primary transition-colors">Publicité</Link></li>
              <li><Link href="#a-propos" className="text-muted-foreground hover:text-primary transition-colors">À Propos</Link></li>
              <li><Link href="#services" className="text-muted-foreground hover:text-primary transition-colors">Services</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-headline font-bold text-lg mb-6">Expertises</h4>
            <ul className="space-y-4">
              <li className="text-muted-foreground">Enseignes Lumineuses</li>
              <li className="text-muted-foreground">Identité Visuelle</li>
              <li className="text-muted-foreground">Community Management</li>
              <li className="text-muted-foreground">Publicité d'Impact</li>
            </ul>
          </div>

          <div>
            <h4 className="font-headline font-bold text-lg mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="text-muted-foreground">+223 75 92 90 67</li>
              <li className="text-muted-foreground break-all">maigadjibrilla686@gmail.com</li>
              <li className="text-muted-foreground">Bamako Faladié, Mali</li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-muted flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-muted-foreground text-sm font-body">
            © {currentYear} MAIGA MULTI CREATOR SERVICE (MMCS). Tous droits réservés.
          </p>
          <p className="text-muted-foreground text-xs flex gap-4">
            <a href="#" className="hover:text-primary transition-colors underline-offset-4 hover:underline">Mentions Légales</a>
            <a href="#" className="hover:text-primary transition-colors underline-offset-4 hover:underline">Confidentialité</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
