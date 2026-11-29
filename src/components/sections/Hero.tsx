import CompanyLogo from "@/components/branding/CompanyLogo";

export default function Hero() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-grid" aria-hidden="true"></div>
        <div className="hero-aura hero-aura--a" aria-hidden="true"></div>
        <div className="hero-aura hero-aura--b" aria-hidden="true"></div>
        <div className="hero-orbit orbit-one" aria-hidden="true"></div>
        <div className="hero-orbit orbit-two" aria-hidden="true"></div>
        <div className="container hero-layout">
          <div className="hero-main reveal is-visible">
            <div className="eyebrow">
              <span className="live-dot"></span> INNOVACIÓN HECHA EN VENEZUELA{" "}
              <span className="eyebrow-line"></span> EST. 2026
            </div>
            <h1 id="hero-title">
              Transformamos ideas en soluciones tecnológicas inteligentes.
            </h1>
            <p>
              En La Contra Tech, C.A. desarrollamos software, inteligencia
              artificial e infraestructura tecnológica para convertir
              necesidades reales en soluciones que impulsan negocios,
              instituciones y ciudades.
            </p>
            <div className="hero-ctas">
              <a className="btn btn-primary" href="#pendiente">
                Descubre lo que creamos <span aria-hidden="true">↗</span>
              </a>
              <a className="btn btn-ghost" href="#contacto">
                Hablemos de tu proyecto <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="hero-proof">
              <div className="hero-proof-icons">
                <span>AI</span>
                <span>DEV</span>
                <span>IoT</span>
              </div>
              <span>
                Ingeniería de software · IA aplicada · Soluciones integrales
              </span>
            </div>
          </div>
          <div
            className="hero-visual reveal is-visible"
            role="img"
            aria-label="La Contra Tech, C.A., junto a sus productos Pendiente, UrbanAI y Abel"
          >
            <div className="visual-glow"></div>
            <div className="hero-hud hero-hud--top">
              <span className="hud-cross">✳</span>
              <span>LA CONTRA / LAB</span>
              <span className="hud-corner">01—04</span>
            </div>
            <div className="hero-core">
              <div className="hero-core-ring r1"></div>
              <div className="hero-core-ring r2"></div>
              <div className="hero-core-ring r3"></div>
              <div className="hero-company-identity">
                <CompanyLogo
                  width={360}
                  className="company-logo--hero"
                  sizes="(max-width: 650px) 260px, (max-width: 1170px) 300px, 360px"
                  priority
                  alt=""
                />
              </div>
            </div>
            <div className="hero-node hero-node--a">
              <span className="hero-node-icon">◈</span>
              <span>
                <b>PENDIENTE</b>
                <small>Visión inteligente</small>
              </span>
            </div>
            <div className="hero-node hero-node--b">
              <span className="hero-node-icon">⌘</span>
              <span>
                <b>URBANAI</b>
                <small>Movilidad conectada</small>
              </span>
            </div>
            <div className="hero-node hero-node--c">
              <span className="hero-node-icon">◎</span>
              <span>
                <b>ABEL</b>
                <small>Asistencia vial</small>
              </span>
            </div>
            <div className="hero-hud hero-hud--bottom">
              <span>CREANDO EL SIGUIENTE PASO</span>
              <span className="status-pulse">● EXPLORAR</span>
            </div>
          </div>
        </div>
        <div className="hero-bottom container">
          <span>DESCUBRE NUESTRO UNIVERSO TECNOLÓGICO</span>
          <span className="scroll-arrow" aria-hidden="true">
            ↓
          </span>
          <span>DESLIZA PARA EXPLORAR</span>
        </div>
      </section>
      <section className="statement section-gap" aria-label="Nuestra visión">
        <div className="container statement-inner reveal">
          <p className="micro-label">NUESTRA VISIÓN / 01</p>
          <h2>
            No desarrollamos tecnología por desarrollarla.{" "}
            <span>La creamos para hacer que las cosas funcionen mejor.</span>
          </h2>
          <p>
            De la supervisión inteligente de un comercio a los sistemas que
            conectarán las ciudades: cada solución comienza con un problema
            real.
          </p>
        </div>
      </section>
    </>
  );
}
