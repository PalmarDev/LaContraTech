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
            <h1 id="hero-title">
              Creamos tecnología que hace crecer tu negocio.
            </h1>
            <p>
              Desarrollamos páginas web, aplicaciones y sistemas para empresas.
              También ofrecemos soluciones de inteligencia artificial, cámaras
              inteligentes e infraestructura tecnológica.
            </p>
            <div className="hero-ctas">
              <a className="btn btn-primary" href="#servicios">
                Conoce nuestros servicios <span aria-hidden="true">↗</span>
              </a>
              <a className="btn btn-ghost" href="#contacto">
                Cuéntanos tu proyecto <span aria-hidden="true">↗</span>
              </a>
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
              <span>LA CONTRA TECH, C.A.</span>
              <span className="hud-corner">VENEZUELA</span>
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
                <small>Vigilancia inteligente</small>
              </span>
            </div>
            <div className="hero-node hero-node--b">
              <span className="hero-node-icon">⌘</span>
              <span>
                <b>URBANAI</b>
                <small>Movilidad inteligente</small>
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
              <span>SOFTWARE · EQUIPOS · INSTALACIÓN</span>
              <span>IDEAS EN DESARROLLO</span>
            </div>
          </div>
        </div>
        <div className="hero-bottom container">
          <span>TECNOLOGÍA PARA TU NEGOCIO</span>
          <span className="scroll-arrow" aria-hidden="true">
            ↓
          </span>
          <span>DESLIZA PARA EXPLORAR</span>
        </div>
      </section>
    </>
  );
}
