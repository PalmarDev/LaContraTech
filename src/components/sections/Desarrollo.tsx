import Image from "next/image";

export default function Desarrollo() {
  return (
    <>
      <section
        className="dev-section"
        id="desarrollo"
        aria-labelledby="dev-title"
      >
        <div className="container dev-top reveal">
          <p className="micro-label mint-text">
            INGENIERÍA SIN FRONTERAS · 04 / 04
          </p>
          <span className="stage-label">SERVICIOS TECNOLÓGICOS</span>
          <h2 id="dev-title">
            Tu idea. <span>Nuestra ingeniería.</span>
            <br />
            Un mundo de posibilidades.
          </h2>
          <p>
            Además de crear productos propios, desarrollamos soluciones
            digitales para quienes necesitan que su tecnología se adapte a la
            operación real de su negocio.
          </p>
        </div>
        <div className="container dev-showcase reveal">
          <div className="dev-showcase-visual">
            <Image
              src="/assets/software-escena.svg"
              alt="Ilustración de un sistema empresarial con panel web, estadísticas y aplicación móvil"
              loading="lazy"
              sizes="(max-width: 900px) 100vw, 55vw"
              width={1200}
              height={720}
              decoding="async"
            />
            <div className="dev-visual-floating">
              <span>⌘</span>
              <div>
                <b>Del concepto al producto</b>
                <small>Diseño · Desarrollo · Integración</small>
              </div>
            </div>
          </div>
          <div className="dev-showcase-copy">
            <p>SOFTWARE PARA EL MUNDO REAL</p>
            <h3>Sistemas hechos alrededor de tu negocio.</h3>
            <div className="dev-solution-tags">
              <span>Comercio</span>
              <span>Hoteles</span>
              <span>Educación</span>
              <span>Salud</span>
              <span>Logística</span>
              <span>Instituciones</span>
            </div>
            <p>
              Portales, plataformas de gestión, aplicaciones móviles,
              automatizaciones, soluciones con IA y sistemas empresariales
              desarrollados por etapas.
            </p>
            <a href="#contacto" className="text-link">
              Cuéntanos qué necesitas <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="container service-grid reveal">
          <article className="service-card">
            <span className="service-no">01 / SOFTWARE</span>
            <div className="service-icon">⌘</div>
            <h3>Plataformas web</h3>
            <p>
              Portales de clientes, tiendas, sistemas administrativos, paneles e
              integraciones comerciales.
            </p>
            <span className="service-chip">Web · Full-stack</span>
          </article>
          <article className="service-card">
            <span className="service-no">02 / APLICACIONES</span>
            <div className="service-icon">▣</div>
            <h3>Aplicaciones móviles</h3>
            <p>
              Experiencias digitales para usuarios y equipos, conectadas con
              servicios y procesos de negocio.
            </p>
            <span className="service-chip">App · Producto</span>
          </article>
          <article className="service-card">
            <span className="service-no">03 / INTELIGENCIA</span>
            <div className="service-icon">✳</div>
            <h3>IA y automatización</h3>
            <p>
              Análisis de información, asistentes empresariales, visión por
              computadora y flujos inteligentes.
            </p>
            <span className="service-chip">AI · Automatización</span>
          </article>
          <article className="service-card">
            <span className="service-no">04 / BACKEND</span>
            <div className="service-icon">≡</div>
            <h3>APIs e integraciones</h3>
            <p>
              Sistemas seguros, conexiones entre plataformas y procesos que
              escalan con el negocio.
            </p>
            <span className="service-chip">Java · Python · APIs</span>
          </article>
          <article className="service-card">
            <span className="service-no">05 / INFRAESTRUCTURA</span>
            <div className="service-icon">▤</div>
            <h3>Servidores y redes</h3>
            <p>
              Arquitectura de servidores, despliegues, redes, cámaras, fibra
              óptica y soluciones en sitio.
            </p>
            <span className="service-chip">Infra · Edge</span>
          </article>
          <article className="service-card">
            <span className="service-no">06 / EVOLUCIÓN</span>
            <div className="service-icon">↗</div>
            <h3>Transformación digital</h3>
            <p>
              Diagnóstico, digitalización de operaciones, mejora de procesos y
              evolución de sistemas existentes.
            </p>
            <span className="service-chip">Estrategia · Soporte</span>
          </article>
        </div>
        <div className="container process reveal">
          <div className="process-title">
            <p className="micro-label">CÓMO TRABAJAMOS</p>
            <h3>De una conversación a una solución.</h3>
          </div>
          <ol>
            <li>
              <span>01</span>
              <b>Descubrimos</b>
              <small>Escuchamos tu necesidad.</small>
            </li>
            <li>
              <span>02</span>
              <b>Diseñamos</b>
              <small>Definimos arquitectura y experiencia.</small>
            </li>
            <li>
              <span>03</span>
              <b>Construimos</b>
              <small>Desarrollamos por entregas.</small>
            </li>
            <li>
              <span>04</span>
              <b>Evolucionamos</b>
              <small>Validamos y mejoramos.</small>
            </li>
          </ol>
        </div>
      </section>
    </>
  );
}
