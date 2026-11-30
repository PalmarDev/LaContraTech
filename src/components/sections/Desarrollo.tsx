const services = [
  {
    title: "Páginas web y tiendas online",
    description: "Creamos páginas y tiendas digitales para presentar tus productos, llegar a nuevos clientes y recibir solicitudes o pedidos.",
    icon: "M3 5h18v14H3z M3 9h18 M6 7h.01 M9 7h.01 M8 13h8 M8 16h5",
  },
  {
    title: "Aplicaciones y sistemas para empresas",
    description: "Desarrollamos herramientas para administrar ventas, inventarios, clientes, reservas y otras actividades de tu negocio.",
    icon: "M3 4h18v16H3z M3 9h18 M9 9v11 M12 13h6 M12 16h4",
  },
  {
    title: "Inteligencia artificial y automatización",
    description: "Te ayudamos a aprovechar la inteligencia artificial para analizar información, organizar tareas y simplificar procesos.",
    icon: "M9 3h6v6H9z M3 15h6v6H3z M15 15h6v6h-6z M12 9v3 M6 15v-3h12v3",
  },
  {
    title: "Cámaras y vigilancia inteligente",
    description: "Combinamos cámaras y software para facilitar la supervisión de negocios, instalaciones y espacios importantes.",
    icon: "M3 6h12v10H3z M15 9l6-3v10l-6-3 M9 16v4 M6 20h6 M6 10h6",
  },
  {
    title: "Servidores, redes e instalaciones",
    description: "Instalamos y configuramos equipos, cámaras, redes y servidores para apoyar las operaciones de tu empresa.",
    icon: "M5 3h14v6H5z M5 12h14v6H5z M8 6h.01 M8 15h.01 M12 18v3 M7 21h10",
  },
  {
    title: "Software personalizado",
    description: "Si necesitas una aplicación que todavía no existe para tu negocio, podemos diseñarla y desarrollarla contigo.",
    icon: "M4 4h6v6H4z M14 14h6v6h-6z M14 4h6v6h-6z M4 14h6v6H4z M10 7h4 M7 10v4 M17 10v4 M10 17h4",
  },
];

export default function Desarrollo() {
  return (
    <section className="dev-section commercial-services" id="servicios" aria-labelledby="dev-title">
      <div className="container commercial-heading reveal" id="desarrollo">
        <h2 id="dev-title">Nuestros Servicios</h2>
        <p>Soluciones para el sector comercial, institucional, empresarial, industrial y de emprendimiento.</p>
      </div>
      <div className="container service-grid reveal">
        {services.map((service) => (
          <article className="service-card" key={service.title}>
            <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={service.icon} />
            </svg>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <a className="text-link" href="#contacto" aria-label={`Consultar este servicio: ${service.title}`}>
              Consultar este servicio <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
