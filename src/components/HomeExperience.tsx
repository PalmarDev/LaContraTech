import Hero from "@/components/sections/Hero";
import Pendiente from "@/components/sections/Pendiente";
import UrbanAI from "@/components/sections/UrbanAI";
import Abel from "@/components/sections/Abel";
import Desarrollo from "@/components/sections/Desarrollo";
import Empresa from "@/components/sections/Empresa";
import Contacto from "@/components/sections/Contacto";
import Navigation from "@/components/Navigation";
import MotionController from "@/components/MotionController";
import Footer from "@/components/Footer";

export default function HomeExperience() {
  return (
    <>
      <Navigation />
      <MotionController />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <Pendiente />
        <UrbanAI />
        <Abel />
        <Desarrollo />
        <Empresa />
        <Contacto />
      </main>
      <Footer />
    </>
  );
}
