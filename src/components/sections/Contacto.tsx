import { companyContact, contact } from "@/lib/site-config";

const channels = [
  {
    label: "Correo electrónico",
    value: companyContact.email,
    href: companyContact.emailHref,
    icon: "M4 5h16v14H4z M4 6l8 6 8-6",
    external: false,
  },
  {
    label: "Teléfono",
    value: companyContact.phone,
    href: companyContact.phoneHref,
    icon: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.79a2 2 0 0 1-.45 2.11L8.09 9.89a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.89.34 1.83.58 2.79.7A2 2 0 0 1 22 16.92z",
    external: false,
  },
  {
    label: "Instagram",
    value: companyContact.instagram,
    href: companyContact.instagramHref,
    icon: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M17.5 6.5h.01",
    external: true,
  },
];

export default function Contacto() {
  return (
    <>
      <section className="contact-section" id="contacto" aria-labelledby="contact-title">
        <div className="container contact-inner reveal">
          <h2 id="contact-title">
            Nosotros te ayudamos a <span>hacerlo realidad.</span>
          </h2>
          <p>
            Cuéntanos tu idea o qué necesita tu negocio. En La Contra Tech
            desarrollamos soluciones tecnológicas adaptadas a tus objetivos.
          </p>
          <address className="contact-details">
            {channels.map(({ label, value, href, icon, external }) => (
              <a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={icon} />
                </svg>
                <span>
                  <strong>{label}</strong>
                  <span>{value}</span>
                </span>
              </a>
            ))}
          </address>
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
