import PendienteDemo from "@/components/demos/PendienteDemo";
import CompanyLogo from "@/components/branding/CompanyLogo";
import { pendienteWebsite } from "@/lib/site-config";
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
          <div className="heading-row">
            <div>
              <span className="product-logo pendiente-mark">
                <span className="mark-eye" aria-hidden="true">
                  ◉
                </span>{" "}
                pendiente<span className="tiny-period">.</span>
              </span>
              <h2 id="pendiente-title">
                Pendiente — Vigilancia inteligente
              </h2>
            </div>
            <div className="title-aside">
              <span className="stage-label">PREPARACIÓN DE PILOTOS</span>
              <p>
                Estamos creando una solución que permitirá aprovechar cámaras
                compatibles para identificar situaciones importantes y facilitar
                la supervisión de comercios, hoteles e instituciones.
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
            <a className="text-link" href={pendienteWebsite} target="_blank" rel="noopener noreferrer">
              Visitar página de Pendiente <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <PendienteDemo />
      </section>
    </>
  );
}
