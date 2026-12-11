'use client';

import { ArrowRight, Clock, Sparkles } from 'lucide-react';
import {
  dispatchServiceSelection,
  type ServiceOptionId,
} from '@/lib/serviceSelection';
import { smoothScrollToSection } from '@/lib/smoothScroll';
import { button3D } from '@/lib/buttonStyles';

interface ServiceItem {
  number: string;
  id: ServiceOptionId;
  category: string;
  title: string;
  description: string;
  deliveryBadge: string;
  featured?: boolean;
  bullets: string[];
  presetMessage: string;
}

const SERVICES: ServiceItem[] = [
  {
    number: '01',
    id: 'web-pos',
    category: 'Desarrollo a la medida',
    title: 'Software a Medida y Plataformas Web',
    description:
      'Construimos aplicaciones web, puntos de venta (POS) y portales internos diseñados alrededor de las reglas reales de tu negocio, sin pagar licencias mensuales por funciones que no usas.',
    deliveryBadge: 'Entrega: 2 – 4 semanas',
    featured: true,
    bullets: [
      'Sistemas de pedidos, inventario y facturación',
      'Enlaces de cobro y control de cajas o turnos',
      'Paneles administrativos con roles y reportes en tiempo real',
    ],
    presetMessage:
      'Hola, me interesa desarrollar una plataforma web o sistema POS a la medida para organizar nuestro flujo de trabajo.',
  },
  {
    number: '02',
    id: 'sheets',
    category: 'Gestión en la nube',
    title: 'Sistemas Operativos en Google Sheets',
    description:
      'Convertimos hojas de cálculo dispersas en herramientas conectadas en Google Sheets con validaciones, flujos automatizados y tableros ejecutivos para controlar caja y operaciones sin errores manuales.',
    deliveryBadge: 'Entrega: 3 – 7 días',
    bullets: [
      'Control diario de ventas, costos y márgenes',
      'Tableros gerenciales listos para tomar decisiones',
      'Hojas colaborativas con validación de errores',
    ],
    presetMessage:
      'Hola, buscamos ordenar nuestra operación con un sistema automatizado en Google Sheets y tableros de control.',
  },
  {
    number: '03',
    id: 'automatizaciones',
    category: 'WhatsApp y Google Workspace',
    title: 'Automatizaciones de WhatsApp y Procesos',
    description:
      'Conectamos WhatsApp con herramientas de Google (Sheets, Forms, Drive, Calendar) y tus flujos internos para que confirmaciones, registros y avisos ocurran solos sin depender de trabajo manual.',
    deliveryBadge: 'Entrega: 3 – 10 días',
    bullets: [
      'Mensajes, confirmaciones y alertas automáticas por WhatsApp',
      'Conexión directa con Google Sheets, Forms, Drive y Calendar',
      'Automatización de procesos repetitivos, seguimientos y reportes',
    ],
    presetMessage:
      'Hola, quiero automatizar procesos de nuestro negocio conectando WhatsApp y herramientas de Google.',
  },
];

export function ServicesSection() {
  const handleRequestService = (service: ServiceItem) => {
    dispatchServiceSelection({
      serviceId: service.id,
      presetMessage: service.presetMessage,
    });
    smoothScrollToSection('#contact');
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-t border-stone-200/70 bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Encabezado de sección */}
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <span className="text-xs font-bold uppercase tracking-widest text-rose-600">
              01 · Qué construimos
            </span>
            <h2
              id="services-heading"
              className="mt-2.5 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl"
            >
              Soluciones técnicas según la etapa de tu empresa
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-stone-600 md:col-span-5">
            No vendemos paquetes cerrados. Implementamos desde una automatización puntual hasta una plataforma web completa según lo que necesites resolver hoy.
          </p>
        </div>

        {/* Lista de servicios */}
        <div className="mt-14 divide-y divide-stone-200/80 border-t border-stone-200/80">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              aria-labelledby={`service-title-${service.id}`}
              className={`group grid gap-6 rounded-2xl px-4 py-9 transition-colors sm:px-6 lg:grid-cols-12 lg:gap-8 ${
                service.featured
                  ? 'bg-rose-50/35 hover:bg-rose-50/60'
                  : 'hover:bg-stone-50/80'
              }`}
            >
              {/* Columna 1: Número, categoría y tiempo */}
              <div className="lg:col-span-3">
                <div className="flex items-center gap-2.5">
                  <span className="text-sm font-extrabold text-rose-600">
                    {service.number}
                  </span>
                  {service.featured && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-semibold text-rose-700">
                      <Sparkles className="h-3 w-3" />
                      Más solicitado
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs font-medium text-stone-500">
                  {service.category}
                </p>

                <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-stone-200/90 bg-white px-2.5 py-1 text-[11px] font-medium text-stone-600">
                  <Clock className="h-3 w-3 text-rose-500" />
                  <span>{service.deliveryBadge}</span>
                </div>
              </div>

              {/* Columna 2: Título y descripción */}
              <div className="lg:col-span-5">
                <h3
                  id={`service-title-${service.id}`}
                  className="text-xl font-bold text-stone-900"
                >
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
                  {service.description}
                </p>
              </div>

              {/* Columna 3: Entregables y CTA */}
              <div className="flex flex-col justify-between lg:col-span-4">
                <ul className="space-y-2 text-xs leading-relaxed text-stone-600">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => handleRequestService(service)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold uppercase tracking-wider ${
                      service.featured ? button3D.primary : button3D.softRose
                    }`}
                  >
                    <span>Solicitar este servicio</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
