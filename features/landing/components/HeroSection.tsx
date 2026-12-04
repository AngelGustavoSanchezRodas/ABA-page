'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, Terminal, FileSpreadsheet, Layers, Sparkles } from 'lucide-react';
import Link from 'next/link';

const previewTabs = [
  {
    id: 'web',
    label: 'Web & POS',
    icon: Terminal,
    accentBg: 'bg-rose-100 text-rose-600',
    title: 'Plataforma Web a Medida',
    subtitle: 'Para negocios que necesitan centralizar pedidos, clientes o ventas.',
    items: [
      { label: 'Acceso', value: 'Desde navegador o celular' },
      { label: 'Datos', value: 'Respaldados y ordenados en un solo lugar' },
      { label: 'Uso', value: 'Interfaz pensada para tu equipo sin curvas largas' },
    ],
  },
  {
    id: 'excel',
    label: 'Excel',
    icon: FileSpreadsheet,
    accentBg: 'bg-orange-100 text-orange-600',
    title: 'Sistemas Operativos en Excel',
    subtitle: 'Para llevar control diario de inventario, caja y movimientos sin enredos.',
    items: [
      { label: 'Fórmulas', value: 'Automatizadas y protegidas contra borrados' },
      { label: 'Reportes', value: 'Resúmenes visuales listos al registrar datos' },
      { label: 'Entrega', value: 'Archivo listo para usar en tu computadora' },
    ],
  },
  {
    id: 'docs',
    label: 'Plantillas',
    icon: Layers,
    accentBg: 'bg-amber-100 text-amber-700',
    title: 'Documentos y Formatos',
    subtitle: 'Para estandarizar cotizaciones, recibos y procesos internos.',
    items: [
      { label: 'Diseño', value: 'Alineado a la identidad visual de tu marca' },
      { label: 'Estructura', value: 'Campos claros para llenar rápido sin errores' },
      { label: 'Formato', value: 'Editables y listos para exportar a PDF' },
    ],
  },
];

const springSmooth = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 24,
};

export const HeroSection = () => {
  const [activeTab, setActiveTab] = useState(previewTabs[0]);
  const ActiveIcon = activeTab.icon;

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-stone-200/80 bg-[#FFFBF7] pt-28 pb-20 sm:pt-36 sm:pb-24 lg:pt-44 lg:pb-32"
    >
      {/* Brillo ambiental suave en melocotón y rosa */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.05, 1], opacity: [0.45, 0.6, 0.45] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-28 right-0 h-[440px] w-[540px] rounded-full bg-gradient-to-bl from-rose-200/50 via-orange-200/45 to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Columna Izquierda */}
          <motion.div
            className="text-left lg:col-span-7"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={springSmooth}
          >
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50/90 px-3.5 py-1 text-xs font-semibold text-orange-800">
              <Sparkles size={13} className="text-rose-500" />
              Triple A Estudio · Software y Automatización
            </span>

            <h1 className="mb-6 text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl lg:text-[3.45rem] lg:leading-[1.09]">
              Construimos el software, las plataformas y las plantillas que ordenan tu operación.
            </h1>

            <p className="mb-9 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
              Reemplazamos tareas repetitivas y archivos desordenados por herramientas prácticas que tu equipo entiende y aprovecha desde el primer día.
            </p>

            <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={springSmooth}>
                <Link
                  href="#contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-rose-500 px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-rose-500/20 transition-colors hover:bg-rose-600 sm:w-auto"
                >
                  Armar mi consulta
                  <ArrowRight size={16} />
                </Link>
              </motion.div>

              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={springSmooth}>
                <Link
                  href="#services"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-6 py-3.5 text-sm font-semibold text-stone-800 transition-colors hover:border-orange-300 hover:bg-orange-50/60 sm:w-auto"
                >
                  Explorar soluciones
                </Link>
              </motion.div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-stone-200 pt-6 text-xs font-medium text-stone-600 sm:text-sm">
              <span className="inline-flex items-center gap-2">
                <Check size={16} className="text-rose-500" />
                Hecho a la medida de tu flujo real
              </span>
              <span className="inline-flex items-center gap-2">
                <Check size={16} className="text-orange-500" />
                Propiedad total de tus archivos y código
              </span>
            </div>
          </motion.div>

          {/* Columna Derecha: Explorador Interactivo */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...springSmooth, delay: 0.1 }}
          >
            <div className="overflow-hidden rounded-2xl border border-orange-200/80 bg-white shadow-xl shadow-orange-950/[0.05]">
              {/* Pestañas interactivas */}
              <div className="flex items-center justify-between gap-1 border-b border-orange-100 bg-[#FFF4EC] p-2">
                {previewTabs.map((tab) => {
                  const isSelected = tab.id === activeTab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`relative flex-1 rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                        isSelected ? 'text-stone-900' : 'text-stone-500 hover:text-stone-800'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="hero-preview-pill"
                          transition={springSmooth}
                          className="absolute inset-0 rounded-xl bg-white shadow-sm"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Contenido animado */}
              <div className="p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: 'easeOut' }}
                  >
                    <div className="mb-4 flex items-center gap-3">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${activeTab.accentBg}`}>
                        <ActiveIcon size={18} />
                      </div>
                      <div>
                        <h2 className="text-base font-bold text-stone-900">{activeTab.title}</h2>
                        <p className="text-xs text-stone-500">{activeTab.subtitle}</p>
                      </div>
                    </div>

                    <div className="space-y-2.5 rounded-xl border border-orange-100 bg-[#FFFBF7] p-4">
                      {activeTab.items.map((row) => (
                        <div
                          key={row.label}
                          className="flex items-start justify-between gap-4 border-b border-stone-200/60 pb-2.5 last:border-none last:pb-0"
                        >
                          <span className="font-mono text-xs font-medium text-stone-400">
                            {row.label}
                          </span>
                          <span className="text-right text-xs font-medium text-stone-800">
                            {row.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};