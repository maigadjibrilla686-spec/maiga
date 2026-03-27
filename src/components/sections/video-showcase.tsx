
"use client";

import { Play } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function VideoShowcase() {
  // Utilisation de la 3ème affiche à la place de l'image du goudron/fond
  const poster = PlaceHolderImages.find(img => img.id === "third-poster");

  return (
    <section id="video" className="py-24 bg-card relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-primary font-headline font-bold tracking-wider uppercase text-sm flex items-center justify-center gap-2">
            <Play className="h-4 w-4 fill-current" /> RÉALISATION VIDÉO
          </h2>
          <h3 className="text-4xl md:text-5xl font-headline font-bold">
            Découvrez notre <span className="text-secondary">Savoir-faire</span> en mouvement
          </h3>
          <p className="text-muted-foreground text-lg font-body">
            La publicité vidéo est le support le plus puissant pour captiver votre audience. Voici un aperçu de la qualité MMCS.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-[2.5rem] blur-2xl opacity-50" />
          <div className="relative aspect-video rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white bg-black">
            <video 
              controls 
              className="w-full h-full object-cover"
              poster={poster?.imageUrl}
            >
              <source src="/video.mp4" type="video/mp4" />
              Votre navigateur ne supporte pas la lecture de vidéos.
            </video>
          </div>
          
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { label: "Qualité", value: "Full HD / 4K" },
              { label: "Impact", value: "Maximum" },
              { label: "Montage", value: "Professionnel" },
              { label: "Diffusion", value: "Multi-support" },
            ].map((stat, i) => (
              <div key={i} className="p-4 rounded-xl bg-background border border-muted shadow-sm hover:border-primary/30 transition-colors">
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">{stat.label}</p>
                <p className="font-headline font-bold text-primary">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
