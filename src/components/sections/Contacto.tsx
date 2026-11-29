import { contact } from "@/lib/site-config";
export default function Contacto() {
  return (
    <>
      <section className="contact-section" id="contacto">
        <div className="container contact-inner reveal">
          <p className="micro-label">EL SIGUIENTE PASO</p>
          <h2>
            Hablemos de lo que <span>podemos crear juntos.</span>
          </h2>
          <p>
            ¿Tienes un negocio que quieres potenciar, una idea tecnológica o una
            propuesta de colaboración? Conversemos sobre las posibilidades.
          </p>
          <div className="contact-actions">
            <a
              className="btn btn-primary btn-big"
              id="contact-link"
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {contact.label} <span aria-hidden="true">↗</span>
            </a>
            <a className="btn btn-ghost" href="#pendiente">
              Volver a Pendiente ↑
            </a>
          </div>
          <div className="contact-types">
            <span>Clientes</span>
            <span>Empresas</span>
            <span>Instituciones</span>
            <span>Socios y aliados</span>
          </div>
        </div>
      </section>
    </>
  );
}
