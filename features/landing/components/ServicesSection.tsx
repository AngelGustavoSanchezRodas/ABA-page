'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

interface ServiceItem {
  id: string;
  contactServiceId: string;
  number: string;
  title: string;
  tag: string;
  description: string;
  deliverables: string[];
}

const services: ServiceItem[] = [
  {
    id: 'soluciones-web',
    contactServiceId: 'software-web',
    number: '01',
    title: 'Software a Medida y Plataformas Web',
    tag: 'Desarrollo Full-Stack',
    description:
      'Construimos aplicaciones web, puntos de venta (POS) y portales internos diseñados alrededor de las reglas reales de tu negocio, sin obligarte a pagar licencias mensuales por funciones que no usas.',
    deliverables: [
      'Sistemas de pedidos, inventario y facturación',
      'Sitios web comerciales de carga rápida',
      'Paneles administrativos con roles y reportes',
    ],
  },
  {
    id: 'sistemas-excel',
    contactServiceId: 'sistema-excel',
    number: '02',
    title: 'Sistemas Operativos en Excel',
    tag: 'Automatización Interna',
    description:
      'Convertimos hojas de cálculo dispersas en herramientas estructuradas con validaciones, flujos automáticos y tableros ejecutivos para controlar caja y operaciones sin errores manuales.',
    deliverables: [
      'Control diario de ventas, costos y márgenes',
      'Tableros interactivos listos para dirección',
      'Plantillas multiusuario con validación de captura',
    ],
  },
  {
    id: 'professional-docs',
    contactServiceId: 'plantillas',
    number: '03',
    title: 'Plantillas y Documentación Corporativa',
    tag: 'Estandarización',
    description:
      'Diseñamos formatos reutilizables y documentación técnica para que tu equipo cotice, opere y entregue proyectos con una presentación impecable en la mitad de tiempo.',
    deliverables: [
      'Propuestas comerciales y cotizaciones automatizadas',
      'Manuales de procesos y guías de operación',
      'Formatos administrativos listos para imprimir o exportar',
    ],
  },
];

export const ServicesSection = () => {
  return (
    <section id="services" className="border-b border-stone-200 bg-[#FFFBF7] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabecera asimétrica */}
        <div className="mb-16 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-widest text-rose-600">
              01 — Qué construimos
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
              Soluciones técnicas según la etapa de tu empresa
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-stone-600">
              No vendemos paquetes cerrados. Implementamos desde una plantilla operativa hasta una plataforma web completa según lo que necesites resolver hoy.
            </p>
          </div>
        </div>

        {/* Lista editorial abierta (sin tarjetas repetitivas) */}
        <div className="divide-y divide-stone-200 border-t border-b border-stone-200">
          {services.map((service) => (
            <div
              key={service.id}
              id={service.id}
              className="group grid grid-cols-1 gap-6 py-10 transition-colors hover:bg-[#FFF4EC]/60 lg:grid-cols-12 lg:gap-8 lg:px-4"
            >
              {/* Número y categoría */}
              <div className="flex items-baseline justify-between lg:col-span-3 lg:flex-col lg:justify-start">
                <span className="font-mono text-sm font-bold text-rose-600">
                  /{service.number}
                </span>
                <span className="mt-1 font-mono text-xs text-stone-500">
                  {service.tag}
                </span>
              </div>

              {/* Título y descripción */}
              <div className="lg:col-span-5">
                <h3 className="mb-3 text-xl font-bold tracking-tight text-stone-900 group-hover:text-rose-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-stone-600 sm:text-base">
                  {service.description}
                </p>
              </div>

              {/* Entregables concretos + enlace */}
              <div className="flex flex-col justify-between lg:col-span-4">
                <ul className="space-y-2 text-sm text-stone-700">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-orange-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <Link
                    href={`#contact?service=${service.contactServiceId}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-stone-900 transition-colors hover:text-rose-600"
                  >
                    Solicitar este servicio
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};