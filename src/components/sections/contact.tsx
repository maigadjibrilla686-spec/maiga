
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Phone, Mail, MapPin, Send, MessageSquare } from "lucide-react";

export function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Message envoyé !",
        description: "Nous reviendrons vers vous très prochainement.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  const openWhatsApp = () => {
    window.open("https://wa.me/22375929067", "_blank");
  };

  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-12">
            <div className="space-y-4">
              <h2 className="text-primary font-headline font-bold tracking-wider uppercase text-sm">CONTACTEZ-NOUS</h2>
              <h3 className="text-4xl md:text-5xl font-headline font-bold">Prêt à booster votre <span className="text-secondary">visibilité ?</span></h3>
              <p className="text-muted-foreground text-lg font-body">
                Une question sur nos tarifs ou nos délais ? Nous sommes disponibles pour répondre à tous vos besoins créatifs à Bamako.
              </p>
            </div>

            <div className="space-y-6">
              {[
                { 
                  icon: <Phone className="h-6 w-6" />, 
                  label: "Téléphones", 
                  value: "+223 75 92 90 67 / 79 51 01 89", 
                  link: "tel:+22375929067" 
                },
                { 
                  icon: <Mail className="h-6 w-6" />, 
                  label: "Email", 
                  value: "maigadjibrilla686@gmail.com", 
                  link: "mailto:maigadjibrilla686@gmail.com" 
                },
                { 
                  icon: <MapPin className="h-6 w-6" />, 
                  label: "Adresse", 
                  value: "Bamako Faladié, Mali", 
                  link: "#" 
                }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="bg-primary/10 p-4 rounded-2xl text-primary">
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-bold text-foreground font-headline">{item.label}</p>
                    <a href={item.link} className="text-muted-foreground hover:text-primary transition-colors text-lg">
                      {item.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={openWhatsApp}
                size="lg" 
                className="w-full sm:w-auto h-16 px-10 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] text-white shadow-xl shadow-green-500/20 font-headline text-lg group"
              >
                <MessageSquare className="mr-3 h-6 w-6 transition-transform group-hover:scale-110" />
                WhatsApp (75 92 90 67)
              </Button>
            </div>
          </div>

          <div className="bg-card p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-muted relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 text-primary/5 pointer-events-none">
              <Send className="w-32 h-32 rotate-12" />
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground font-headline">Nom Complet</label>
                <Input required placeholder="Votre nom" className="h-14 bg-muted/50 border-none rounded-xl" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground font-headline">Email</label>
                <Input required type="email" placeholder="votre@email.com" className="h-14 bg-muted/50 border-none rounded-xl" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground font-headline">Message</label>
                <Textarea required placeholder="Dites-nous en plus sur votre projet (Branding, Web, Community Management...)" className="min-h-[150px] bg-muted/50 border-none rounded-xl py-4" />
              </div>
              <Button 
                disabled={isSubmitting}
                type="submit" 
                className="w-full h-14 rounded-xl text-lg font-headline shadow-lg bg-primary hover:bg-primary/90"
              >
                {isSubmitting ? "Envoi en cours..." : "Envoyer le message"}
                {!isSubmitting && <Send className="ml-2 h-5 w-5" />}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
