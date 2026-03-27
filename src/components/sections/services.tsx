
"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { 
  Palette, 
  Layers, 
  Megaphone, 
  Monitor, 
  PenTool, 
  Layout, 
  Share2,
  Tv,
  Users,
  Printer,
  Globe,
  Star
} from "lucide-react";

const services = [
  {
    title: "Identité & Branding",
    description: "Conception de logos, chartes graphiques et identité visuelle complète pour votre marque.",
    icon: <Palette className="h-8 w-8 text-primary" />,
    color: "bg-primary/5"
  },
  {
    title: "Community Management",
    description: "Création et gestion de pages professionnelles (Facebook, Instagram, LinkedIn) et Boostage.",
    icon: <Users className="h-8 w-8 text-blue-500" />,
    color: "bg-blue-500/5"
  },
  {
    title: "Développement Web",
    description: "Conception de sites web modernes et professionnels adaptés à votre activité.",
    icon: <Globe className="h-8 w-8 text-emerald-500" />,
    color: "bg-emerald-500/5"
  },
  {
    title: "Supports d'Impression",
    description: "Affiches, Flyers, Dépliants, Catalogues, Calendriers et Documents Administratifs.",
    icon: <Printer className="h-8 w-8 text-orange-500" />,
    color: "bg-orange-500/5"
  },
  {
    title: "Signalétique",
    description: "Plaques, Enseignes, Kakémonos et supports de communication grand format.",
    icon: <Megaphone className="h-8 w-8 text-rose-500" />,
    color: "bg-rose-500/5"
  },
  {
    title: "Textiles Personnalisés",
    description: "Polos, Casquettes, Tee-shirts et Étiquettes personnalisés à l'image de votre entreprise.",
    icon: <Star className="h-8 w-8 text-amber-500" />,
    color: "bg-amber-500/5"
  },
  {
    title: "Papeterie Business",
    description: "Cartes de visite, cartes de mariage et factures personnalisées professionnelles.",
    icon: <Layout className="h-8 w-8 text-purple-500" />,
    color: "bg-purple-500/5"
  },
  {
    title: "Cachets & Objets",
    description: "Conception de cachets professionnels et objets publicitaires sur mesure.",
    icon: <PenTool className="h-8 w-8 text-indigo-500" />,
    color: "bg-indigo-500/5"
  }
];

export function Services() {
  return (
    <section id="services" className="py-24">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-primary font-headline font-bold tracking-wider uppercase text-sm">NOS SERVICES</h2>
          <h3 className="text-4xl md:text-5xl font-headline font-bold">Expertise Multi <span className="text-secondary">Créateur</span></h3>
          <p className="text-muted-foreground text-lg font-body">
            Une gamme complète de solutions créatives pour votre communication visuelle et digitale au Mali.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="border-none shadow-md hover:shadow-xl transition-all duration-300 group hover:-translate-y-2 bg-card overflow-hidden">
              <div className={`h-2 w-full ${service.color.replace('/5', '')}`} />
              <CardHeader className="pt-8">
                <div className={`p-4 rounded-2xl w-fit ${service.color} mb-4 group-hover:scale-110 transition-transform`}>
                  {service.icon}
                </div>
                <CardTitle className="text-xl font-headline font-bold mb-2">{service.title}</CardTitle>
                <CardDescription className="text-muted-foreground font-body leading-relaxed text-sm">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <button className="text-primary font-semibold text-xs flex items-center gap-2 group/btn">
                  En savoir plus
                  <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
                </button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
