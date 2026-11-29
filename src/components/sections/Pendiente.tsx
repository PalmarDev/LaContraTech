import PendienteDemo from "@/components/demos/PendienteDemo";
import CompanyLogo from "@/components/branding/CompanyLogo";
export default function Pendiente() {
  return (
    <>
      <section
        className="product-section pendiente-section"
        id="pendiente"
        aria-labelledby="pendiente-title"
      >
        <div className="product-noise" aria-hidden="true"></div>
        <div className="container section-heading reveal">
          <p className="micro-label mint-text">PRODUCTO INSIGNIA · 01 / 04</p>
          <div className="heading-row">
            <div>
              <span className="product-logo pendiente-mark">
                <span className="mark-eye" aria-hidden="true">
                  ◉
                </span>{" "}
                pendiente<span className="tiny-period">.</span>
              </span>
              <h2 id="pendiente-title">
                Siempre <em>pendiente</em> de lo que importa.
              </h2>
            </div>
            <div className="title-aside">
              <span className="stage-label">CAMINO A SU PILOTO COMERCIAL</span>
              <p>
                Vigilancia inteligente para comercios, hoteles, edificios e
                instituciones.
              </p>
            </div>
          </div>
          <div className="product-endorsement">
            <p>
              Pendiente, vigilancia inteligente impulsada por{" "}
              <strong>Vision AI</strong>.
              <span>Un producto de La Contra Tech, C.A.</span>
            </p>
            <CompanyLogo width={138} sizes="138px" />
          </div>
        </div>
        <PendienteDemo />
        <div className="container stage-cards reveal">
          <div>
            <span>01</span>
            <h4>Integración con cámaras</h4>
            <p>
              Un puente entre la infraestructura existente y nuevas funciones
              inteligentes.
            </p>
          </div>
          <div>
            <span>02</span>
            <h4>Análisis cerca de la cámara</h4>
            <p>
              Procesamiento local y sincronización planificada cuando vuelve la
              conectividad.
            </p>
          </div>
          <div>
            <span>03</span>
            <h4>Información para decidir</h4>
            <p>
              Eventos, imágenes de evidencia y consultas reunidos en una
              interfaz.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
