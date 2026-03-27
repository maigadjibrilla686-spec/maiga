
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { Publicite } from "@/components/sections/publicite";
import { VideoShowcase } from "@/components/sections/video-showcase";
import { Portfolio } from "@/components/sections/portfolio";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <About />
        <Services />
        <VideoShowcase />
        <Publicite />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
