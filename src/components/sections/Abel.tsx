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
            <span className="stage-label">INVESTIGACIÓN Y PROTOTIPO</span>
            <h2 id="abel-title">
              Abel — Asistencia para motociclistas
            </h2>
            <p>
              Desarrollamos el concepto de un dispositivo que combinará cámaras,
              sensores y avisos para ofrecer información útil al motociclista
              durante sus recorridos.
            </p>
            <div className="abel-stats">
              <div>
                <span className="abel-stat-icon">◉</span>
                <b>Cámaras</b>
                <small>Observar el entorno</small>
              </div>
              <div>
                <span className="abel-stat-icon">◌</span>
                <b>Sensores</b>
                <small>Explorar distancias</small>
              </div>
              <div>
                <span className="abel-stat-icon">⌖</span>
                <b>Avisos</b>
                <small>Información en estudio</small>
              </div>
            </div>
            <a className="text-link" href="#contacto">
              Consultar sobre Abel <span aria-hidden="true">↗</span>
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
              <span>VISUALIZACIÓN DEL CONCEPTO EN ESTUDIO</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
