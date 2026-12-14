import { About } from "@/components/About";
import { Achievements } from "@/components/Achievements";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Leadership } from "@/components/Leadership";
import { Ventures } from "@/components/Ventures";
import { Vision } from "@/components/Vision";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Leadership />
      <Ventures />
      <Experience />
      <Achievements />
      <Vision />
      <Contact />
    </>
  );
}
