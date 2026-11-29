import Image from "next/image";

const steps = [
  ["Nos cuentas tu idea.", "Escuchamos lo que necesitas resolver."],
  ["Te proponemos una solución.", "Explicamos cómo funcionará y qué necesitas."],
  ["La desarrollamos.", "Construimos la solución y revisamos los resultados contigo."],
  ["Te acompañamos.", "Ofrecemos instalación, capacitación o soporte según el servicio contratado."],
];

export default function Proceso() {
  return (
    <section className="work-section section-gap" id="como-trabajamos" aria-labelledby="process-title">
      <div className="container work-intro reveal">
        <div className="commercial-heading">
          <h2 id="process-title">¿Cómo trabajamos?</h2>
          <p>Desde la primera conversación hasta una solución que puedas usar.</p>
        </div>
        <figure>
          <Image src="/assets/software-escena.svg" alt="Ilustración de una página web y una aplicación para administrar un negocio" width={1200} height={720} sizes="(max-width: 900px) 100vw, 45vw" loading="lazy" />
          <figcaption>Ilustración de un sistema. Los datos son de ejemplo.</figcaption>
        </figure>
      </div>
      <div className="container process work-process reveal">
        <ol>
          {steps.map(([title, description], index) => (
            <li key={title}>
              <span className="step-number" aria-hidden="true">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
