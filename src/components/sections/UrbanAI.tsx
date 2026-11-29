import Image from "next/image";

export default function UrbanAI() {
  return (
    <>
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
              <span>EJEMPLO ILUSTRATIVO DE TRÁNSITO</span>
            </div>
          </div>
          <div className="split-copy reveal">
            <span className="stage-label">PROYECTO EN DESARROLLO CONCEPTUAL</span>
            <h2 id="urban-title">
              UrbanAI — Movilidad inteligente
            </h2>
            <p>
              Un proyecto para ayudar a comprender el tránsito, analizar el
              movimiento de vehículos y ofrecer información útil para mejorar la
              planificación vial.
            </p>
            <div className="feature-stacks">
              <div>
                <span className="feature-icon">↗</span>
                <div>
                  <b>Comprender el tránsito</b>
                  <small>
                    Estudiar cuántos vehículos pasan y cómo se mueven.
                  </small>
                </div>
              </div>
              <div>
                <span className="feature-icon">⌁</span>
                <div>
                  <b>Apoyar la planificación vial</b>
                  <small>
                    Explorar información útil para organizar la circulación.
                  </small>
                </div>
              </div>
              <div>
                <span className="feature-icon">▦</span>
                <div>
                  <b>Revisar situaciones importantes</b>
                  <small>
                    Facilitar la revisión humana de eventos de tránsito.
                  </small>
                </div>
              </div>
            </div>
            <a className="text-link" href="#contacto">
              Consultar sobre UrbanAI{" "}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
