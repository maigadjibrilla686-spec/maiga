
"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Megaphone, Star, Download } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  const posterImage = PlaceHolderImages.find(img => img.id === "main-poster");
  const logo = PlaceHolderImages.find(img => img.id === "main-logo");

  const handleDownload = () => {
    if (!posterImage) return;
    const link = document.createElement('a');
    link.href = posterImage.imageUrl;
    link.download = "affiche-officielle-mmcs.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="accueil" className="relative pt-32 pb-20 overflow-hidden min-h-screen flex items-center bg-background">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col space-y-8 max-w-2xl">
            <div className="flex items-center gap-6 animate-in fade-in slide-in-from-left duration-700">
              <div className="relative w-24 h-24 rounded-2xl overflow-hidden border-2 border-primary bg-white shadow-2xl p-1">
                {logo && (
                  <Image 
                    src={logo.imageUrl} 
                    alt="Logo MMCS" 
                    fill 
                    className="object-contain"
                    priority
                  />
                )}
              </div>
              <div className="flex flex-col">
                <span className="text-primary font-bold tracking-widest text-xs uppercase font-headline">MAIGA MULTI CREATOR SERVICE</span>
                <span className="font-headline font-black text-2xl uppercase tracking-tighter text-foreground">BAMAKO - MALI</span>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 self-start">
              <Megaphone className="h-4 w-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Publicité & Design Professionnel</span>
            </div>
            
            <h1 className="font-headline text-5xl md:text-7xl font-bold leading-tight text-foreground uppercase">
              VOTRE <span className="text-primary italic">IMAGE</span> <br />
              NOTRE <span className="text-secondary">PASSION</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed font-body">
              Spécialistes en **Identité Visuelle et Publicité** à Bamako. Nous donnons vie à vos projets avec impact et créativité.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button asChild size="lg" className="h-14 px-8 text-lg rounded-full font-headline bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25">
                <Link href="#publicite">
                  Nos Services
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button onClick={handleDownload} variant="outline" size="lg" className="h-14 px-8 text-lg rounded-full font-headline border-primary text-primary hover:bg-primary/5 transition-colors">
                <Download className="mr-2 h-5 w-5" />
                Télécharger l'Affiche
              </Button>
            </div>
            
            <div className="flex items-center gap-6 pt-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="bg-secondary/20 p-2 rounded-full">
                  <Star className="h-5 w-5 text-secondary fill-secondary" />
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-foreground text-xl uppercase">Officiel</span>
                  <span>Affiche 2024-2025</span>
                </div>
              </div>
              <div className="w-px h-10 bg-border" />
              <div className="flex flex-col">
                <span className="font-bold text-foreground text-xl">MALI</span>
                <span>Bamako Faladié</span>
              </div>
            </div>
          </div>
          
          <div className="relative lg:h-[750px] w-full group">
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-[2rem] blur-3xl opacity-50 group-hover:opacity-75 transition-opacity" />
            <div className="relative h-full w-full rounded-[2.5rem] overflow-hidden border-4 border-primary/30 shadow-2xl transition-transform duration-500 hover:scale-[1.01] bg-white">
              {posterImage && (
                <Image
                  src={posterImage.imageUrl}
                  alt="Affiche Officielle MAIGA MULTI CREATOR SERVICE"
                  fill
                  className="object-contain p-2"
                  priority
                />
              )}
            </div>
            <div className="absolute bottom-6 right-6 bg-secondary text-secondary-foreground px-6 py-3 rounded-xl font-bold shadow-xl animate-bounce z-20 uppercase tracking-tighter">
              Affiche Officielle
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />
    </section>
  );
}
