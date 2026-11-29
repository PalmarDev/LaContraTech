import Hero from "@/components/sections/Hero";
import Pendiente from "@/components/sections/Pendiente";
import UrbanAI from "@/components/sections/UrbanAI";
import Abel from "@/components/sections/Abel";
import Desarrollo from "@/components/sections/Desarrollo";
import Proceso from "@/components/sections/Proceso";
import Empresa from "@/components/sections/Empresa";
import Contacto from "@/components/sections/Contacto";
import Navigation from "@/components/Navigation";
import MotionController from "@/components/MotionController";
import Footer from "@/components/Footer";
import { pendienteWebsite } from "@/lib/site-config";

export default function HomeExperience() {
  return (
    <>
      <Navigation />
      <MotionController />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <Desarrollo />
        <section className="products-intro" id="productos" aria-labelledby="products-title">
          <div className="container commercial-heading reveal">
            <h2 id="products-title">Nuestros productos</h2>
            <p>Además de desarrollar soluciones para tu empresa, creamos proyectos propios. Conoce para qué servirán y en qué etapa se encuentran.</p>
            <div className="product-jumps">
              <a className="text-link" href={pendienteWebsite} target="_blank" rel="noopener noreferrer">Conoce Pendiente <span aria-hidden="true">↗</span></a>
              <a className="text-link" href="#urbanai">Explora UrbanAI <span aria-hidden="true">↓</span></a>
              <a className="text-link" href="#abel">Conoce el proyecto Abel <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </section>
        <Pendiente />
        <UrbanAI />
        <Abel />
        <Proceso />
        <Empresa />
        <Contacto />
      </main>
      <Footer />
    </>
  );
}
