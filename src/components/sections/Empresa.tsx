import CompanyLogo from "@/components/branding/CompanyLogo";

export default function Empresa() {
  return (
    <>
      <section className="solutions-section section-gap" id="soluciones" aria-labelledby="solutions-title">
        <div className="container solutions-grid">
          <div className="solutions-intro reveal">
            <h2 id="solutions-title">
              Soluciones adaptadas a cada cliente
            </h2>
            <p>
              Elegimos contigo cómo comenzar, según lo que tienes y lo que necesitas.
            </p>
          </div>
          <div className="options-stack reveal">
            <div className="option">
              <span className="option-index">A</span>
              <div>
                <h3>Ya tienes equipos</h3>
                <p>
                  Estudiamos cómo aprovechar la infraestructura compatible que posees.
                </p>
              </div>
            </div>
            <div className="option">
              <span className="option-index">B</span>
              <div>
                <h3>Quieres iniciar paso a paso</h3>
                <p>
                  Podemos desarrollar tu proyecto por etapas, comenzando por lo
                  que más necesitas y ampliándolo a medida que tu negocio avance.
                </p>
              </div>
            </div>
            <div className="option">
              <span className="option-index">C</span>
              <div>
                <h3>Necesitas una solución completa</h3>
                <p>
                  Coordinamos el software, los equipos, la instalación y la integración.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="company-section" id="nosotros" aria-labelledby="company-title">
        <div className="container company-grid">
          <div className="company-head reveal">
            <h2 id="company-title">
              Tecnología venezolana para empresas que quieren avanzar.
            </h2>
            <p>
              Somos La Contra Tech, C.A., una empresa tecnológica venezolana
              dedicada al desarrollo de software, inteligencia artificial e
              infraestructura. Creamos soluciones propias y ayudamos a otras
              empresas a convertir sus ideas y necesidades en herramientas útiles.
            </p>
          </div>
          <div className="company-signature reveal">
            <CompanyLogo
              width={400}
              className="company-logo--signature"
              sizes="(max-width: 650px) 270px, (max-width: 900px) 400px, 30vw"
            />
            <small>DISEÑAMOS · CONECTAMOS · CONSTRUIMOS</small>
            <div className="company-sig-bottom">
              <span>LA CONTRA TECH, C.A.</span>
              <span>VENEZUELA</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
