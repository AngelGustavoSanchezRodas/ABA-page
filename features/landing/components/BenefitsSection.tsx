'use client';

import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'Escuchamos cómo operas hoy',
    detail:
      'Revisamos juntos tu flujo actual para detectar dónde se pierde tiempo o se duplican tareas, antes de escribir código o armar plantillas.',
  },
  {
    num: '02',
    title: 'Avances visibles desde el inicio',
    detail:
      'Te mostramos versiones funcionales en etapas cortas para que pruebes la herramienta con casos reales y hagamos ajustes a tiempo.',
  },
  {
    num: '03',
    title: 'Entrega lista para tu equipo',
    detail:
      'Te entregamos tus archivos o sistema funcionando junto con una guía clara para que tú y tu equipo lo usen con total autonomía.',
  },
];

const commitments = [
  {
    tag: 'Propiedad total',
    detail: 'El código y los archivos entregados son 100% tuyos.',
  },
  {
    tag: 'Sin rentas ocultas',
    detail: 'Pagas por el desarrollo de tu solución, sin cuotas por usuario.',
  },
  {
    tag: 'Alcance claro',
    detail: 'Definimos qué se entrega y cómo funciona antes de arrancar.',
  },
  {
    tag: 'Trato directo',
    detail: 'Hablas directamente con quien diseña y programa tu proyecto.',
  },
];

export const BenefitsSection = () => {
  return (
    <section id="benefits" className="bg-[#1C1214] py-24 text-stone-100 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="mb-16 max-w-2xl"
        >
          <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-widest text-orange-300">
            02 — Forma de trabajo
          </p>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Un proceso claro, sin vueltas innecesarias
          </h2>
          <p className="text-base leading-relaxed text-stone-400">
            Nos enfocamos en resolver lo que tu negocio necesita hoy, manteniendo comunicación directa en cada paso.
          </p>
        </motion.div>

        {/* 3 pasos con entrada escalonada */}
        <div className="grid grid-cols-1 gap-10 border-t border-white/10 pt-12 md:grid-cols-3 md:gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ type: 'spring', stiffness: 240, damping: 24, delay: index * 0.1 }}
              className="flex flex-col"
            >
              <span className="mb-4 font-mono text-2xl font-bold text-rose-400">
                {step.num}
              </span>
              <h3 className="mb-3 text-lg font-semibold text-white">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-stone-400">
                {step.detail}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Compromisos reales sin números inventados */}
        <div className="mt-16 grid grid-cols-1 gap-6 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {commitments.map((item) => (
            <div key={item.tag}>
              <p className="text-sm font-semibold text-orange-300">{item.tag}</p>
              <p className="mt-1 text-xs leading-relaxed text-stone-400">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};