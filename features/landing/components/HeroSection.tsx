'use client';

import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  FileSpreadsheet,
  Globe,
  Sparkles,
  Zap,
} from 'lucide-react';
import {
  dispatchServiceSelection,
  type ServiceOptionId,
} from '@/lib/serviceSelection';
import { smoothScrollToSection } from '@/lib/smoothScroll';
import { button3D } from '@/lib/buttonStyles';

interface HeroTab {
  id: ServiceOptionId;
  tabLabel: string;
  badge: string;
  title: string;
  description: string;
  deliveryTime: string;
  idealFor: string;
  resultMetric: string;
  icon: React.ComponentType<{ className?: string }>;
}

const HERO_TABS: HeroTab[] = [
  {
    id: 'web-pos',
    tabLabel: 'Web & POS',
    badge: 'Plataforma a medida',
    title: 'Plataforma Web o Punto de Venta',
    description:
      'Controla ventas, inventario, clientes y reportes desde cualquier dispositivo con reglas hechas para tu negocio.',
    deliveryTime: '2 a 4 semanas',
    idealFor: 'Negocios en crecimiento y comercios',
    resultMetric: 'Cero cierres de caja manuales',
    icon: Globe,
  },
  {
    id: 'sheets',
    tabLabel: 'Sheets',
    badge: 'Sistema operativo en Google Sheets',
    title: 'Control Operativo Automatizado',
    description:
      'Hojas de Google Sheets en la nube con tableros automáticos, alertas de stock y flujos claros para tu equipo.',
    deliveryTime: '3 a 7 días hábiles',
    idealFor: 'Equipos que ya trabajan con hojas de cálculo',
    resultMetric: 'Reportes listos en 1 clic',
    icon: FileSpreadsheet,
  },
  {
    id: 'automatizaciones',
    tabLabel: 'Automatización',
    badge: 'WhatsApp y Herramientas Google',
    title: 'Automatizaciones de WhatsApp y Procesos',
    description:
      'Conectamos WhatsApp con Google Sheets, Forms, Drive y tus procesos diarios para enviar avisos, registrar pedidos y actualizar datos sin captura manual.',
    deliveryTime: '3 a 10 días hábiles',
    idealFor: 'Negocios que atienden y operan por WhatsApp',
    resultMetric: 'Seguimiento y registro en automático',
    icon: Zap,
  },
];

const AUTO_ROTATE_MS = 4800;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (isPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_TABS.length);
    }, AUTO_ROTATE_MS);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const activeTab = HERO_TABS[activeIndex];
  const ActiveIcon = activeTab.icon;

  const handleSelectAndScroll = (serviceId: ServiceOptionId) => {
    dispatchServiceSelection({ serviceId });
    smoothScrollToSection('#contact');
  };

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % HERO_TABS.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + HERO_TABS.length) % HERO_TABS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = HERO_TABS.length - 1;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    setActiveIndex(nextIndex);
    setIsPaused(true);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[#FFFBF9] pt-28 pb-20 md:pt-36 md:pb-28"
    >
      {/* Resplandor ambiental cálido muy sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[460px] w-[460px] rounded-full bg-rose-100/60 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-12 lg:gap-10">
        {/* Columna izquierda: Propuesta de valor */}
        <div className="lg:col-span-7">
          <p className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-rose-600">
            <Sparkles className="h-3.5 w-3.5 text-rose-500" />
            <span>Tecnología práctica para empresas y emprendedores</span>
          </p>

          <h1
            id="hero-heading"
            className="text-4xl font-extrabold tracking-tight text-stone-900 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]"
          >
            Construimos el software, los sistemas y las automatizaciones que ordenan tu operación.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
            Reemplazamos tareas repetitivas y archivos desordenados por herramientas prácticas que tu equipo entiende y aprovecha desde el primer día.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => handleSelectAndScroll(activeTab.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold ${button3D.primary}`}
            >
              <span>Armar mi consulta</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <a
              href="#services"
              className={`inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-sm font-semibold ${button3D.secondary}`}
            >
              Explorar soluciones
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-stone-200/80 pt-6 text-xs font-medium text-stone-500">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-rose-500" />
              Hecho a la medida de tu flujo real
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-rose-500" />
              Propiedad total sin rentas forzadas
            </span>
          </div>
        </div>

        {/* Columna derecha: Tarjeta interactiva con auto-avance */}
        <div
          className="lg:col-span-5"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setIsPaused(false);
            }
          }}
        >
          <div className="overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-[0_20px_50px_-20px_rgba(28,25,23,0.12)]">
            {/* Selector de pestañas */}
            <div
              role="tablist"
              aria-label="Soluciones principales"
              className="grid grid-cols-3 gap-1.5 border-b border-stone-100 bg-stone-100/80 p-1.5"
            >
              {HERO_TABS.map((tab, index) => {
                const isSelected = index === activeIndex;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    id={`hero-tab-${tab.id}`}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    aria-controls={`hero-tabpanel-${tab.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    onClick={() => {
                      setActiveIndex(index);
                      setIsPaused(true);
                    }}
                    className={`rounded-lg px-2 py-2 text-xs font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 sm:px-3 ${
                      isSelected
                        ? 'border border-stone-200/90 bg-white text-stone-900 shadow-[0_2px_0_0_#e7e5e4]'
                        : 'border border-transparent text-stone-500 hover:text-stone-800 active:translate-y-px'
                    }`}
                  >
                    {tab.tabLabel}
                  </button>
                );
              })}
            </div>

            {/* Contenido de la pestaña activa */}
            <div
              id={`hero-tabpanel-${activeTab.id}`}
              role="tabpanel"
              aria-labelledby={`hero-tab-${activeTab.id}`}
              tabIndex={0}
              className="p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600 ring-1 ring-rose-100">
                  <ActiveIcon className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-rose-600">
                    {activeTab.badge}
                  </span>
                  <p className="mt-0.5 text-base font-bold text-stone-900">
                    {activeTab.title}
                  </p>
                </div>
              </div>

              <p className="mt-3.5 text-sm leading-relaxed text-stone-600">
                {activeTab.description}
              </p>

              <dl className="mt-5 space-y-2.5 rounded-xl bg-stone-50/90 p-4 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-stone-500">Tiempo estimado</dt>
                  <dd className="font-semibold text-stone-900">
                    {activeTab.deliveryTime}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-stone-200/60 pt-2.5">
                  <dt className="text-stone-500">Ideal para</dt>
                  <dd className="text-right font-semibold text-stone-900">
                    {activeTab.idealFor}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-stone-200/60 pt-2.5">
                  <dt className="text-stone-500">Impacto directo</dt>
                  <dd className="font-semibold text-rose-600">
                    {activeTab.resultMetric}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => handleSelectAndScroll(activeTab.id)}
                className={`mt-5 flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold ${button3D.softRose}`}
              >
                <span>Cotizar {activeTab.tabLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Indicador visual de rotación */}
            <div className="grid grid-cols-3 gap-1 bg-stone-100 px-6 pb-3 pt-1">
              {HERO_TABS.map((tab, index) => (
                <div
                  key={tab.id}
                  className="h-1 overflow-hidden rounded-full bg-stone-200"
                >
                  <div
                    className={`h-full rounded-full bg-rose-500 transition-all duration-500 ${
                      index === activeIndex
                        ? 'w-full opacity-100'
                        : index < activeIndex
                          ? 'w-full opacity-35'
                          : 'w-0 opacity-0'
                    }`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
