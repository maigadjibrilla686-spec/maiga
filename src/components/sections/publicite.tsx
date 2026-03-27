
"use client";

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Megaphone, Tv, Monitor, Map, Zap, Target } from "lucide-react";

const advertisingExpertises = [
  {
    title: "Enseignes Lumineuses",
    description: "Conception et installation d'enseignes haute visibilité pour boutiques et entreprises à Bamako.",
    icon: <Zap className="h-6 w-6" />,
  },
  {
    title: "Spots Télévisés",
    description: "Création de visuels d'impact pour vos campagnes de publicité à la télévision malienne.",
    icon: <Tv className="h-6 w-6" />,
  },
  {
    title: "Publicité Digitale",
    description: "Campagnes sponsorisées sur Facebook, Instagram et Google pour toucher votre cible locale.",
    icon: <Monitor className="h-6 w-6" />,
  },
  {
    title: "Affichage Urbain",
    description: "Panneaux publicitaires stratégiques et signalétique pour une présence physique forte.",
    icon: <Map className="h-6 w-6" />,
  },
];

export function Publicite() {
  // Utilisation directe de l'affiche officielle au lieu de l'image de voiture
  const adImage = PlaceHolderImages.find(img => img.id === "main-poster");

  return (
    <section id="publicite" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-primary font-headline font-bold tracking-wider uppercase text-sm flex items-center gap-2">
                <Megaphone className="h-4 w-4" /> NOTRE EXPERTISE PUBLICITAIRE
              </h2>
              <h3 className="text-4xl md:text-5xl font-headline font-bold leading-tight">
                Donnez de la <span className="text-primary">Visibilité</span> à votre marque au <span className="text-secondary">Mali</span>.
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed font-body">
                La publicité n'est pas seulement une question d'image, c'est une question de résultats. Chez MAIGA MULTI CREATOR SERVICE, nous créons des campagnes qui captent l'attention et génèrent de la croissance.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {advertisingExpertises.map((item, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-card border border-muted hover:border-primary/50 transition-colors group">
                  <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h4 className="font-bold font-headline mb-2">{item.title}</h4>
                  <p className="text-sm text-muted-foreground font-body leading-snug">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4 p-6 bg-secondary/5 rounded-2xl border border-secondary/20">
              <div className="bg-secondary p-3 rounded-full text-white">
                <Target className="h-6 w-6" />
              </div>
              <div>
                <p className="font-bold text-foreground">Stratégie Orientée Résultats</p>
                <p className="text-sm text-muted-foreground">Chaque pixel est pensé pour convertir vos prospects.</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[3/4] relative rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white bg-white">
              {adImage && (
                <Image
                  src={adImage.imageUrl}
                  alt="Affiche Officielle MMCS"
                  fill
                  className="object-contain p-2"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent pointer-events-none" />
              <div className="absolute bottom-10 left-10 right-10 text-primary">
                <p className="text-xl font-bold font-headline leading-tight bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-primary/20 text-center uppercase tracking-tighter">
                  Impact Visuel Garanti
                </p>
              </div>
            </div>
            
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-secondary/20 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
