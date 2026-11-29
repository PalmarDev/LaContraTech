"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";

type Scenario = "zona" | "merodeo" | "afluencia" | "caja";
const order: Scenario[] = ["zona", "merodeo", "afluencia", "caja"];
const scenarios: Record<
  Scenario,
  {
    name: string;
    description: string;
    title: string;
    text: string;
    count: string;
  }
> = {
  zona: {
    name: "Zona restringida",
    description:
      "Una zona delimitada ayuda a destacar ingresos a espacios que requieren supervisión.",
    title: "Ingreso a zona definida",
    text: "Señal visual para revisión",
    count: "02 PERSONAS EN ESCENA",
  },
  merodeo: {
    name: "Merodeo",
    description:
      "Un escenario conceptual muestra cómo destacar una permanencia prolongada alrededor de un punto de interés.",
    title: "Permanencia en área observada",
    text: "Escenario de detección conceptual",
    count: "ZONA DE PERMANENCIA",
  },
  afluencia: {
    name: "Afluencia",
    description:
      "Una visualización de futuras mediciones de afluencia permite imaginar tendencias de paso y ocupación.",
    title: "Actividad del área observada",
    text: "Indicadores ilustrativos de afluencia",
    count: "ANÁLISIS DE AFLUENCIA",
  },
  caja: {
    name: "Área de caja",
    description:
      "El concepto de alertas operativas puede extenderse a la atención de áreas de caja y puntos sensibles.",
    title: "Actividad junto al mostrador",
    text: "Concepto de alerta operativa",
    count: "ÁREA DE CAJA",
  },
};

export default function PendienteDemo() {
  const [scenario, setScenario] = useState<Scenario>("zona");
  const [autoplay, setAutoplay] = useState(false);
  const [motionPaused, setMotionPaused] = useState(true);
  const demoRef = useRef<HTMLDivElement>(null);
  const visible = useRef(false);
  const tabs = useRef<Partial<Record<Scenario, HTMLButtonElement | null>>>({});

  function select(next: Scenario) {
    setAutoplay(false);
    setScenario(next);
  }

  function handleTabKey(
    event: KeyboardEvent<HTMLButtonElement>,
    key: Scenario,
  ) {
    let next: Scenario;
    const index = order.indexOf(key);
    switch (event.key) {
      case "ArrowRight":
        next = order[(index + 1) % order.length];
        break;
      case "ArrowLeft":
        next = order[(index + order.length - 1) % order.length];
        break;
      case "Home":
        next = order[0];
        break;
      case "End":
        next = order[order.length - 1];
        break;
      default:
        return;
    }
    event.preventDefault();
    select(next);
    tabs.current[next]?.focus({ preventScroll: true });
    const tab = tabs.current[next];
    if (tab?.parentElement) {
      const list = tab.parentElement;
      if (tab.offsetLeft < list.scrollLeft) list.scrollLeft = tab.offsetLeft;
      else if (
        tab.offsetLeft + tab.offsetWidth >
        list.scrollLeft + list.clientWidth
      )
        list.scrollLeft = tab.offsetLeft + tab.offsetWidth - list.clientWidth;
    }
  }

  useEffect(() => {
    const element = demoRef.current;
    if (!element) return;
    const syncMotion = () =>
      setMotionPaused(document.documentElement.dataset.motion !== "running");
    syncMotion();
    window.addEventListener("marketing-motion-change", syncMotion);
    const observer = new IntersectionObserver((entries) => {
      visible.current = entries.some((entry) => entry.isIntersecting);
    });
    observer.observe(element);
    const beforeMatch = (event: Event) => {
      const key = (event.target as HTMLElement).dataset.scenarioPanel as
        Scenario | undefined;
      if (key && order.includes(key)) {
        setAutoplay(false);
        setScenario(key);
      }
    };
    element.addEventListener("beforematch", beforeMatch);
    return () => {
      observer.disconnect();
      window.removeEventListener("marketing-motion-change", syncMotion);
      element.removeEventListener("beforematch", beforeMatch);
    };
  }, []);

  useEffect(() => {
    if (!autoplay || motionPaused) return;
    const timer = window.setInterval(() => {
      if (document.hidden || !visible.current) return;
      setScenario(
        (previous) => order[(order.indexOf(previous) + 1) % order.length],
      );
    }, 5600);
    return () => window.clearInterval(timer);
  }, [autoplay, motionPaused]);

  return (
    <div className="container product-showcase" ref={demoRef}>
      <div className="product-content reveal">
        <div className="section-kicker">
          PENDIENTE / IMPULSADO POR VISION AI
        </div>
        <h3>
          Tu espacio tiene cámaras.
          <br />
          <span>Ahora puede tener información.</span>
        </h3>
        <p>
          Pendiente transforma imágenes de cámaras compatibles en información
          visual para supervisar espacios y consultar eventos. Estamos
          preparando el producto para sus primeras experiencias piloto.
        </p>
        <div className="capabilities">
          <span>Zonas restringidas</span>
          <span>Detección de personas</span>
          <span>Registro de eventos</span>
          <span>Reglas configurables</span>
        </div>
        <div className="demo-switch-label">
          <span className="live-dot"></span> EXPLORA UNA SIMULACIÓN DE LAS
          CAPACIDADES
        </div>
        <div
          className="scenario-buttons"
          role="tablist"
          aria-label="Escenarios demostrativos de Pendiente"
        >
          {order.map((key) => (
            <button
              key={key}
              ref={(node) => {
                tabs.current[key] = node;
              }}
              type="button"
              role="tab"
              className="scenario-tab"
              id={`scenario-tab-${key}`}
              aria-selected={scenario === key}
              tabIndex={scenario === key ? 0 : -1}
              data-scenario={key}
              onClick={() => select(key)}
              onFocus={() => select(key)}
              onKeyDown={(event) => handleTabKey(event, key)}
            >
              {scenarios[key].name}
            </button>
          ))}
        </div>
        <div className="scenario-panels">
          {order.map((key) => (
            <div
              key={key}
              role="tabpanel"
              id={`scenario-panel-${key}`}
              data-scenario-panel={key}
              aria-labelledby={`scenario-tab-${key}`}
              hidden={scenario !== key}
              aria-hidden={scenario !== key}
              tabIndex={scenario === key ? 0 : -1}
              ref={(node) => {
                if (node && scenario !== key)
                  node.setAttribute("hidden", "until-found");
              }}
            >
              <p className="scenario-copy">{scenarios[key].description}</p>
            </div>
          ))}
        </div>
        <button
          className="demo-playback"
          type="button"
          aria-pressed={autoplay}
          disabled={motionPaused}
          onClick={() => setAutoplay((value) => !value)}
        >
          {autoplay ? "Pausar escenarios" : "Reproducir escenarios"}
        </button>
        <a className="text-link" href="#contacto">
          Solicitar información sobre Pendiente{" "}
          <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div
        className="monitor-scene reveal"
        id="pendiente-demo"
        data-mode={scenario}
      >
        <div className="monitor-shell">
          <div className="monitor-bar">
            <span className="monitor-app">
              <span className="monitor-app-dot"></span> pendiente <span>/</span>{" "}
              Vista de cámara
            </span>
            <span className="monitor-bar-actions">
              <i></i>
              <i></i>
              <i></i>
              <span>DEMO</span>
            </span>
          </div>
          <div className="camera-view">
            <Image
              src="/assets/pendiente-escena.svg"
              loading="lazy"
              sizes="(max-width: 900px) 100vw, 60vw"
              width={1200}
              height={720}
              decoding="async"
              alt="Ilustración de un comercio con estanterías, caja y visitantes"
            />
            <div className="camera-vignette"></div>
            <span className="cam-tag">
              <i></i> SIMULACIÓN · ÁREA COMERCIAL
            </span>
            <span className="cam-time">ESCENA SINTÉTICA</span>
            <div className="zone-overlay" aria-hidden="true">
              <span>ZONA DE INTERÉS</span>
            </div>
            <div className="track-person track-one" aria-hidden="true">
              <small>PERSONA 01</small>
            </div>
            <div className="track-person track-two" aria-hidden="true">
              <small>PERSONA 02</small>
            </div>
            <div className="counter-floating" id="counter-label">
              {scenarios[scenario].count}
            </div>
            <div className="scan-line"></div>
            <div className="event-toast">
              <span className="toast-dot"></span>
              <div>
                <small>OBSERVACIÓN ILUSTRATIVA</small>
                <strong id="event-title">{scenarios[scenario].title}</strong>
                <span id="event-text">{scenarios[scenario].text}</span>
              </div>
            </div>
          </div>
          <div className="monitor-metrics">
            <div>
              <small>ESCENARIO</small>
              <b id="metric-scenario">{scenarios[scenario].name}</b>
            </div>
            <div>
              <small>ORIGEN</small>
              <b>Escena sintética</b>
            </div>
            <div>
              <small>MODALIDAD</small>
              <b>Analítica local</b>
            </div>
            <div className="metric-signal">
              <small>TIPO</small>
              <b>Simulación</b>
            </div>
          </div>
        </div>
        <div className="floating-evidence">
          <span className="evidence-symbol">▣</span>
          <div>
            <small>EVENTOS Y EVIDENCIAS</small>
            <strong>Una historia visual de lo que ocurre</strong>
          </div>
        </div>
        <div className="scene-caption">
          Visualización conceptual para uso comercial · No es video en vivo ni
          resultado de un despliegue real.
        </div>
      </div>
    </div>
  );
}
