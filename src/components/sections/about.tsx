
"use client";

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { CheckCircle2 } from "lucide-react";

export function About() {
  const aboutImage = PlaceHolderImages.find(img => img.id === "secondary-poster");

  return (
    <section id="a-propos" className="py-24 bg-card">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="aspect-[2/3] relative rounded-3xl overflow-hidden shadow-2xl border-4 border-primary/20 bg-white">
              {aboutImage && (
                <Image
                  src={aboutImage.imageUrl}
                  alt={aboutImage.description}
                  fill
                  className="object-contain p-2"
                />
              )}
            </div>
            <div className="absolute -top-6 -right-6 bg-primary text-white p-8 rounded-2xl shadow-xl hidden sm:block">
              <p className="text-4xl font-bold font-headline">Mali</p>
              <p className="text-sm font-medium">Basé à Bamako</p>
            </div>
          </div>

          <div className="space-y-8 order-1 lg:order-2">
            <div className="space-y-4">
              <h2 className="text-primary font-headline font-bold tracking-wider uppercase text-sm">NOTRE IDENTITÉ</h2>
              <h3 className="text-4xl md:text-5xl font-headline font-bold leading-tight">
                MAÏGA MULTI <span className="text-secondary">CREATOR</span> SERVICE
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed font-body">
                Spécialistes en **Identité Visuelle et Publicité** à Bamako. MAÏGA MULTI CREATOR SERVICE transforme vos besoins en solutions visuelles concrètes, du digital aux supports physiques grand format.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {[
                "Branding & Logos",
                "Community Management",
                "Développement Web",
                "Boostage Réseaux",
                "Supports Publicitaires",
                "Signalétique & Plaques"
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="bg-primary/10 p-1 rounded-full">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  </div>
                  <span className="font-medium text-foreground">{item}</span>
                </div>
              ))}
            </div>

            <p className="text-muted-foreground font-body italic border-l-4 border-primary pl-4">
              "Création et gestion de pages professionnelles pour propulser votre visibilité au Mali avec MAÏGA MULTI CREATOR SERVICE."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
