import { contact } from "@/lib/site-config";
export default function Contacto() {
  return (
    <>
      <section className="contact-section" id="contacto" aria-labelledby="contact-title">
        <div className="container contact-inner reveal">
          <h2 id="contact-title">
            Cuéntanos qué necesitas. <span>Nosotros te ayudamos a darle forma.</span>
          </h2>
          <p>
            Ya sea una página web, un sistema para tu empresa, una instalación
            tecnológica o una idea que quieras desarrollar, nos gustaría conocer
            tu proyecto.
          </p>
          <p className="contact-channel">Puedes escribirnos en {contact.channel}.</p>
          <div className="contact-options">
            {[
              ["Solicitar un servicio", "Cuéntanos qué necesita tu negocio."],
              ["Consultar sobre nuestros productos", "Pregunta por Pendiente, UrbanAI o Abel."],
              ["Proponer una alianza o colaboración", "Conversemos sobre tu propuesta."],
            ].map(([title, description]) => (
              <a key={title} href={contact.href} target="_blank" rel="noopener noreferrer">
                <strong>{title} <span aria-hidden="true">↗</span></strong>
                <span>{description}</span>
              </a>
            ))}
          </div>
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
          </div>
        </div>
      </section>
    </>
  );
}
