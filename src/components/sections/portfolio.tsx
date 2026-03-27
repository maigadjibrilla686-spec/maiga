
"use client";

import Image from "next/image";
import { useState } from "react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";
import { ExternalLink, Download, Star } from "lucide-react";

const categories = ["Tous", "Affiches", "Branding", "Publicité"];

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("Tous");

  const poster1 = PlaceHolderImages.find(i => i.id === "main-poster");
  const poster2 = PlaceHolderImages.find(i => i.id === "secondary-poster");
  const poster3 = PlaceHolderImages.find(i => i.id === "third-poster");
  const poster4 = PlaceHolderImages.find(i => i.id === "fourth-poster");
  const poster5 = PlaceHolderImages.find(i => i.id === "fifth-poster");

  const portfolioItems = [
    { 
      id: "poster-1", 
      title: "Affiche Officielle 1", 
      category: "Affiches", 
      image: poster1,
      downloadable: true,
      featured: true
    },
    { 
      id: "poster-2", 
      title: "Affiche Officielle 2", 
      category: "Affiches", 
      image: poster2,
      downloadable: true,
      featured: true
    },
    { 
      id: "poster-3", 
      title: "Affiche Officielle 3", 
      category: "Affiches", 
      image: poster3,
      downloadable: true,
      featured: true
    },
    { 
      id: "poster-4", 
      title: "Affiche Officielle 4", 
      category: "Affiches", 
      image: poster4,
      downloadable: true,
      featured: true
    },
    { 
      id: "poster-5", 
      title: "Affiche Officielle 5", 
      category: "Affiches", 
      image: poster5,
      downloadable: true,
      featured: true
    },
    { id: 6, title: "Logo Moderne", category: "Branding", image: PlaceHolderImages.find(i => i.id === "portfolio-grid-1") },
    { id: 7, title: "Enseigne Lumineuse", category: "Publicité", image: PlaceHolderImages.find(i => i.id === "portfolio-grid-2") },
    { id: 8, title: "Impression Textile", category: "Branding", image: PlaceHolderImages.find(i => i.id === "portfolio-grid-3") },
  ];

  const filteredItems = activeCategory === "Tous" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  const handleDownload = (imageUrl: string | undefined, title: string) => {
    if (!imageUrl) return;
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `${title.toLowerCase().replace(/\s+/g, '-')}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="portfolio" className="py-24 bg-card">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div className="space-y-4 max-w-2xl">
            <h2 className="text-primary font-headline font-bold tracking-wider uppercase text-sm">GALERIE DE PUBLICATIONS</h2>
            <h3 className="text-4xl md:text-5xl font-headline font-bold">Nos Réalisations & <span className="text-secondary">Affiches</span></h3>
            <p className="text-muted-foreground font-body leading-relaxed">
              Explorez l'univers créatif de **MAIGA MULTI CREATOR SERVICE**. Téléchargez nos affiches officielles et découvrez nos projets à Bamako.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "px-6 py-2 rounded-full text-sm font-semibold transition-all",
                  activeCategory === category 
                    ? "bg-primary text-white shadow-lg" 
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredItems.map((item) => (
            <div 
              key={item.id} 
              className={cn(
                "group relative aspect-[3/4] rounded-[2rem] overflow-hidden bg-muted animate-in fade-in zoom-in duration-500 border-4 border-transparent transition-all hover:border-primary/20",
                item.featured && "border-primary/40 shadow-2xl shadow-primary/10"
              )}
            >
              {item.image && (
                <Image
                  src={item.image.imageUrl}
                  alt={item.title}
                  fill
                  className={cn(
                    "transition-transform duration-700 group-hover:scale-110",
                    item.featured ? "object-contain bg-white p-4" : "object-cover"
                  )}
                />
              )}

              {item.featured && (
                <div className="absolute top-6 left-6 z-10">
                  <span className="bg-secondary text-secondary-foreground text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full flex items-center gap-1.5 shadow-xl border border-white/20">
                    <Star className="h-3 w-3 fill-current" /> Officiel
                  </span>
                </div>
              )}
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8 text-white">
                <span className="text-sm font-medium mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 text-secondary">
                  {item.category}
                </span>
                <h4 className="text-xl font-headline font-bold mb-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                  {item.title}
                </h4>
                <div className="flex gap-3 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-150">
                  {item.downloadable && (
                    <button 
                      onClick={() => handleDownload(item.image?.imageUrl, item.title)}
                      className="bg-primary text-white p-3 rounded-full shadow-lg hover:scale-110 transition-transform flex items-center justify-center border border-white/20"
                      title="Télécharger l'affiche officielle"
                    >
                      <Download className="h-5 w-5" />
                    </button>
                  )}
                  <button className="bg-white text-primary p-3 rounded-full shadow-lg hover:scale-110 transition-transform flex items-center justify-center">
                    <ExternalLink className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
