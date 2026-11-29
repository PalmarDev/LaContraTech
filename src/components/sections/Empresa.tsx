import CompanyLogo from "@/components/branding/CompanyLogo";

export default function Empresa() {
  return (
    <>
      <section className="solutions-section section-gap" id="soluciones">
        <div className="container solutions-grid">
          <div className="solutions-intro reveal">
            <p className="micro-label mint-text">SOLUCIONES FLEXIBLES</p>
            <h2>
              La tecnología se adapta a <span>tu realidad.</span>
            </h2>
            <p>
              Podemos desarrollar sobre la infraestructura que ya tienes o
              planificar una solución integral con software, equipos,
              instalación y acompañamiento.
            </p>
          </div>
          <div className="options-stack reveal">
            <div className="option">
              <span className="option-index">A</span>
              <div>
                <h3>Con tus propios equipos</h3>
                <p>
                  Integramos software y servicios sobre infraestructura
                  compatible existente.
                </p>
              </div>
              <span>↗</span>
            </div>
            <div className="option">
              <span className="option-index">B</span>
              <div>
                <h3>Implementación por etapas</h3>
                <p>
                  Diseñamos un camino de adopción acorde con tus prioridades.
                </p>
              </div>
              <span>↗</span>
            </div>
            <div className="option">
              <span className="option-index">C</span>
              <div>
                <h3>Solución integral</h3>
                <p>
                  Coordinamos el desarrollo, aprovisionamiento, instalación e
                  integración.
                </p>
              </div>
              <span>↗</span>
            </div>
          </div>
        </div>
      </section>
      <section className="company-section" id="nosotros">
        <div className="container company-grid">
          <div className="company-head reveal">
            <p className="micro-label mint-text">SOBRE NOSOTROS</p>
            <h2>
              La Contra Tech<span>.</span>
            </h2>
            <p className="company-tagline">
              Ingeniería con identidad. Innovación con propósito.
            </p>
            <p>
              Somos una empresa tecnológica venezolana que construye soluciones
              de software, inteligencia artificial e infraestructura con mirada
              de largo plazo. Nuestro portafolio combina productos propios con
              ingeniería a la medida.
            </p>
            <div className="tech-tags">
              <span>Next.js / React</span>
              <span>Java / Spring</span>
              <span>Python / IA</span>
              <span>PostgreSQL</span>
              <span>Edge Computing</span>
              <span>Cloud & Infra</span>
            </div>
          </div>
          <div className="company-signature reveal">
            <CompanyLogo
              width={400}
              className="company-logo--signature"
              sizes="(max-width: 650px) 270px, (max-width: 900px) 400px, 30vw"
            />
            <small>DISEÑAMOS · CONECTAMOS · CONSTRUIMOS</small>
            <div className="company-sig-bottom">
              <span>2026</span>
              <span>MARACAIBO, VENEZUELA</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
