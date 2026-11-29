import { contact } from "@/lib/site-config";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-top">
        <a className="footer-logo" href="#inicio">
          LA CONTRA <b>TECH</b>
          <small>C.A.</small>
        </a>
        <p>
          Software, inteligencia artificial e infraestructura para nuevas
          posibilidades.
        </p>
        <a href={contact.href} target="_blank" rel="noopener noreferrer">
          {contact.channel} ↗
        </a>
      </div>
      <div className="container footer-bottom">
        <span>
          © 2026 La Contra Tech, C.A. · Todos los derechos reservados.
        </span>
        <span>Propiedad intelectual de Gabriel Palmar.</span>
        <span>Visualizaciones ilustrativas de productos y conceptos.</span>
      </div>
    </footer>
  );
}
