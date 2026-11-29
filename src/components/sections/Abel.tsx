import Image from "next/image";

export default function Abel() {
  return (
    <>
      <section
        className="product-section abel-section"
        id="abel"
        aria-labelledby="abel-title"
      >
        <div className="container split-grid split-grid--abel">
          <div className="split-copy reveal">
            <p className="micro-label mint-text">
              INNOVACIÓN EN MOVILIDAD · 03 / 04
            </p>
            <span className="stage-label">INVESTIGACIÓN Y PROTOTIPADO</span>
            <h2 id="abel-title">
              Abel.
              <br />
              Un nuevo sentido de <em>atención</em> en la vía.
            </h2>
            <p>
              Exploramos un sistema de asistencia para motocicletas y vehículos
              que combine visión por computadora, sensores de proximidad,
              posicionamiento GPS y alertas comprensibles para el conductor.
            </p>
            <div className="abel-stats">
              <div>
                <span className="abel-stat-icon">◉</span>
                <b>Visión del entorno</b>
                <small>Cámaras y análisis visual</small>
              </div>
              <div>
                <span className="abel-stat-icon">◌</span>
                <b>Sensores cercanos</b>
                <small>Proximidad y contexto</small>
              </div>
              <div>
                <span className="abel-stat-icon">⌖</span>
                <b>Rutas y alertas</b>
                <small>GPS y avisos en estudio</small>
              </div>
            </div>
            <a className="text-link" href="#contacto">
              Conocer la visión de Abel <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="abel-visual reveal">
            <div className="abel-image">
              <Image
                src="/assets/abel-escena.svg"
                alt="Ilustración de una motocicleta con elementos gráficos de sensores, navegación y análisis del entorno"
                loading="lazy"
                sizes="(max-width: 900px) 100vw, 55vw"
                width={1200}
                height={720}
                decoding="async"
              />
              <div className="abel-scanner scanner-1"></div>
              <div className="abel-scanner scanner-2"></div>
              <div className="abel-hud hud-left">
                <small>CONTEXTO</small>
                <b>ENTORNO</b>
                <span>◉ Visualización</span>
              </div>
              <div className="abel-hud hud-right">
                <small>RUTA</small>
                <b>GPS</b>
                <span>⌖ Navegación</span>
              </div>
              <div className="abel-signal signal-1"></div>
              <div className="abel-signal signal-2"></div>
              <div className="abel-signal signal-3"></div>
              <span className="illustration-watermark">
                ABEL / CONCEPTO DE PRODUCTO
              </span>
            </div>
            <div className="abel-visual-footer">
              <span>MÁS INFORMACIÓN. MEJORES DECISIONES.</span>
              <span>✦ · 03</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
