import { contact } from "@/lib/site-config";
import CompanyLogo from "@/components/branding/CompanyLogo";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-top">
        <a className="footer-logo" href="#inicio">
          <CompanyLogo width={208} className="company-logo--footer" />
        </a>
        <p>
          <strong>La Contra Tech, C.A.</strong>
          Desarrollo de software · Inteligencia artificial · Infraestructura
          tecnológica.
        </p>
        <a href={contact.href} target="_blank" rel="noopener noreferrer">
          {contact.channel} ↗
        </a>
      </div>
      <div className="container footer-bottom">
        <span>
          © La Contra Tech, C.A. Todos los derechos reservados.
        </span>
        <span>Propiedad intelectual de Gabriel Palmar.</span>
        <span>Visualizaciones ilustrativas de productos y conceptos.</span>
      </div>
    </footer>
  );
}
