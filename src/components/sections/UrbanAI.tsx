import Image from "next/image";

export default function UrbanAI() {
  return (
    <>
      <div className="interlude">
        <div className="container">
          <p>DE LOS ESPACIOS PRIVADOS A LAS CIUDADES DEL MAÑANA</p>
          <div className="interlude-line"></div>
          <span aria-hidden="true">✳</span>
        </div>
      </div>
      <section
        className="product-section urban-section"
        id="urbanai"
        aria-labelledby="urban-title"
      >
        <div className="container split-grid split-grid--urban">
          <div className="urban-visual reveal">
            <div className="image-frame">
              <Image
                src="/assets/urbanai-escena.svg"
                loading="lazy"
                sizes="(max-width: 900px) 100vw, 55vw"
                width={1200}
                height={720}
                decoding="async"
                alt="Ilustración cenital de una intersección urbana con vehículos, cruces peatonales y semáforos"
              />
              <div className="urban-gridlines"></div>
              <div className="urban-detect car1">
                <span>VEHÍCULO</span>
              </div>
              <div className="urban-detect car2">
                <span>FLUJO</span>
              </div>
              <div className="urban-route" aria-hidden="true"></div>
              <div className="urban-mini-stat stat-a">
                <small>MOVILIDAD</small>
                <b>FLUJO VIAL</b>
                <span>Patrones de tránsito</span>
              </div>
              <div className="urban-mini-stat stat-b">
                <small>ANALÍTICA</small>
                <b>INTERSECCIONES</b>
                <span>Vista conceptual</span>
              </div>
              <span className="illustration-watermark">
                URBANAI / SIMULACIÓN CONCEPTUAL
              </span>
            </div>
            <div className="urban-visual-footer">
              <span>DISEÑO DE MOVILIDAD INTELIGENTE</span>
              <span>✦ · 02</span>
            </div>
          </div>
          <div className="split-copy reveal">
            <p className="micro-label mint-text">PRÓXIMA FRONTERA · 02 / 04</p>
            <span className="stage-label">VISIÓN DE DESARROLLO</span>
            <h2 id="urban-title">
              Urban<span>AI.</span>
              <br />
              Ciudades que <em>entienden</em> su movimiento.
            </h2>
            <p>
              Imaginamos infraestructura urbana capaz de convertir cámaras y
              sensores en datos útiles para gestionar la movilidad, analizar
              incidencias y apoyar decisiones de planificación vial.
            </p>
            <div className="feature-stacks">
              <div>
                <span className="feature-icon">↗</span>
                <div>
                  <b>Analítica del tránsito</b>
                  <small>
                    Conteo, clasificación y tendencias de movilidad.
                  </small>
                </div>
              </div>
              <div>
                <span className="feature-icon">⌁</span>
                <div>
                  <b>Información para semaforización</b>
                  <small>
                    Indicadores que pueden orientar mejoras del flujo urbano.
                  </small>
                </div>
              </div>
              <div>
                <span className="feature-icon">▦</span>
                <div>
                  <b>Evidencia para revisión</b>
                  <small>
                    Registro visual de situaciones viales, sujeto a evaluación
                    humana.
                  </small>
                </div>
              </div>
            </div>
            <a className="text-link" href="#contacto">
              Explorar una alianza para UrbanAI{" "}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
