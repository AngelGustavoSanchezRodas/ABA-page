'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Copy, Check, ArrowUpRight, Sparkles, Phone, RotateCcw } from 'lucide-react';
import { ARRIVE_CONTACT_EVENT, SELECT_CONTACT_SERVICE_EVENT } from '@/lib/smoothScroll';

const WHATSAPP_NUMBER = '50258463811';
const CONTACT_PHONE_DISPLAY = '+502 5846 3811';

const serviceOptions = [
  {
    id: 'software-web',
    label: 'Software / Plataforma Web',
    placeholder: 'Ej. Necesito un sistema web para registrar pedidos y controlar inventario...',
  },
  {
    id: 'sistema-excel',
    label: 'Sistema en Excel',
    placeholder: 'Ej. Quiero ordenar el control diario de ventas y caja en una hoja automatizada...',
  },
  {
    id: 'plantillas',
    label: 'Plantillas y Docs',
    placeholder: 'Ej. Busco formatos profesionales para cotizaciones y reportes de mi negocio...',
  },
  {
    id: 'orientacion',
    label: 'Quiero recomendación',
    placeholder: 'Cuéntame qué tarea te quita más tiempo hoy y vemos qué opción te conviene más...',
  },
];

export const ContactSection = () => {
  const [selectedService, setSelectedService] = useState(serviceOptions[0]);
  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [details, setDetails] = useState('');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const [isArrivedHighlight, setIsArrivedHighlight] = useState(false);
  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const arriveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const selectServiceById = (serviceId: string | null) => {
      if (!serviceId) return;
      const matched = serviceOptions.find((option) => option.id === serviceId);
      if (matched) {
        setSelectedService(matched);
      }
    };

    const syncFromHash = () => {
      const [, query] = window.location.hash.split('?');
      if (!query) return;
      const params = new URLSearchParams(query);
      selectServiceById(params.get('service'));
    };

    const handleSelectService = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      selectServiceById(customEvent.detail);
    };

    const handleArrive = () => {
      if (arriveTimeoutRef.current) {
        clearTimeout(arriveTimeoutRef.current);
      }
      setIsArrivedHighlight(true);
      arriveTimeoutRef.current = setTimeout(() => {
        setIsArrivedHighlight(false);
      }, 1100);
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener(SELECT_CONTACT_SERVICE_EVENT, handleSelectService);
    window.addEventListener(ARRIVE_CONTACT_EVENT, handleArrive);

    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener(SELECT_CONTACT_SERVICE_EVENT, handleSelectService);
      window.removeEventListener(ARRIVE_CONTACT_EVENT, handleArrive);
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
      if (arriveTimeoutRef.current) {
        clearTimeout(arriveTimeoutRef.current);
      }
    };
  }, []);

  const cleanName = name.trim();
  const cleanBusiness = business.trim();
  const cleanDetails = details.trim();
  const hasUserInput = Boolean(cleanName || cleanBusiness || cleanDetails);

  const greetingLine = cleanName
    ? `Hola Triple A Estudio, soy ${cleanName}${cleanBusiness ? ` de ${cleanBusiness}` : ''}.`
    : cleanBusiness
      ? `Hola Triple A Estudio, te escribo de ${cleanBusiness}.`
      : 'Hola Triple A Estudio.';

  const generatedMessage = [
    greetingLine,
    `Me interesa: *${selectedService.label}*.`,
    cleanDetails
      ? `Lo que busco resolver: ${cleanDetails}`
      : 'Me gustaría conversar sobre lo que necesito para mi negocio.',
  ].join('\n');

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    generatedMessage
  )}`;

  const handleCopyMessage = async () => {
    if (copyTimeoutRef.current) {
      clearTimeout(copyTimeoutRef.current);
    }
    try {
      await navigator.clipboard.writeText(generatedMessage);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }
    copyTimeoutRef.current = setTimeout(() => setCopyStatus('idle'), 3000);
  };

  const handleReset = () => {
    setName('');
    setBusiness('');
    setDetails('');
    setCopyStatus('idle');
  };

  return (
    <section id="contact" className="bg-[#FFFBF7] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Columna Izquierda: Formulario constructor */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ type: 'spring', stiffness: 250, damping: 24 }}
            className="lg:col-span-7"
          >
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-widest text-rose-600">
              03 — Contacto directo
            </p>
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
              Arma tu mensaje y platiquemos
            </h2>
            <p className="mb-8 max-w-xl text-base leading-relaxed text-stone-600">
              Selecciona lo que necesitas, completa un par de datos y te llevamos directo al chat con el mensaje ya listo para que te responda personalmente.
            </p>

            <div
              className={`space-y-6 rounded-2xl border bg-white p-6 transition-all duration-500 sm:p-8 ${
                isArrivedHighlight
                  ? 'border-rose-300 shadow-md shadow-rose-500/10 ring-2 ring-rose-200/80'
                  : 'border-stone-200 shadow-sm'
              }`}
            >
              {/* Selector animado de servicio */}
              <div>
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <span
                    id="contact-service-label"
                    className="block text-xs font-semibold uppercase tracking-wider text-stone-500"
                  >
                    1. ¿Qué te gustaría construir?
                  </span>
                  {hasUserInput && (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-xs font-medium text-stone-500 transition-colors hover:text-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                    >
                      <RotateCcw size={12} />
                      Limpiar
                    </button>
                  )}
                </div>
                <div
                  role="radiogroup"
                  aria-labelledby="contact-service-label"
                  className="grid grid-cols-1 gap-2 sm:grid-cols-2"
                >
                  {serviceOptions.map((option) => {
                    const isActive = option.id === selectedService.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="radio"
                        aria-checked={isActive}
                        onClick={() => setSelectedService(option)}
                        className={`relative rounded-xl border px-4 py-3 text-left text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 ${
                          isActive
                            ? 'border-rose-300 text-rose-950'
                            : 'border-stone-200 bg-[#FFFBF7] text-stone-600 hover:border-orange-300 hover:text-stone-900'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="contact-service-pill"
                            transition={{ type: 'spring', stiffness: 300, damping: 26 }}
                            className="absolute inset-0 rounded-xl bg-rose-50"
                          />
                        )}
                        <span className="relative z-10">{option.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Nombre y Negocio */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="client-name" className="mb-1.5 block text-xs font-semibold text-stone-700">
                    2. Tu nombre
                  </label>
                  <input
                    id="client-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Andrea Morales"
                    className="w-full rounded-xl border border-stone-300 bg-[#FFFBF7] px-3.5 py-2.5 text-sm text-stone-900 placeholder-stone-400 transition-colors focus:border-rose-500 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="client-business" className="mb-1.5 block text-xs font-semibold text-stone-700">
                    Negocio o proyecto <span className="font-normal text-stone-400">(opcional)</span>
                  </label>
                  <input
                    id="client-business"
                    type="text"
                    value={business}
                    onChange={(e) => setBusiness(e.target.value)}
                    placeholder="Ej. Distribuidora El Sol"
                    className="w-full rounded-xl border border-stone-300 bg-[#FFFBF7] px-3.5 py-2.5 text-sm text-stone-900 placeholder-stone-400 transition-colors focus:border-rose-500 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Detalle libre */}
              <div>
                <label htmlFor="client-details" className="mb-1.5 block text-xs font-semibold text-stone-700">
                  3. Cuéntame brevemente qué necesitas
                </label>
                <textarea
                  id="client-details"
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder={selectedService.placeholder}
                  className="w-full resize-none rounded-xl border border-stone-300 bg-[#FFFBF7] px-3.5 py-2.5 text-sm text-stone-900 placeholder-stone-400 transition-colors focus:border-rose-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </motion.div>

          {/* Columna Derecha: Vista previa en vivo de la plantilla de mensaje */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ type: 'spring', stiffness: 250, damping: 24, delay: 0.1 }}
            className="lg:col-span-5 lg:sticky lg:top-24"
          >
            <div className="rounded-2xl border border-orange-200 bg-[#FFF4EC] p-6 sm:p-7">
              <div className="mb-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-900">
                  <Sparkles size={14} className="text-rose-500" />
                  Vista previa del mensaje
                </span>
                <span className="font-mono text-[11px] text-stone-500">Listo para enviar</span>
              </div>

              {/* Burbuja de mensaje estilo chat */}
              <div className="mb-6 rounded-2xl rounded-tl-sm border border-orange-200/80 bg-white p-4 text-sm leading-relaxed whitespace-pre-line [overflow-wrap:anywhere] text-stone-800 shadow-sm">
                {generatedMessage}
              </div>

              <div className="flex flex-col gap-3">
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-500 px-5 py-3.5 text-sm font-semibold text-white shadow-sm shadow-rose-500/20 transition-colors hover:bg-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF4EC]"
                >
                  <MessageCircle size={18} />
                  Enviar mensaje por WhatsApp
                  <ArrowUpRight size={16} />
                </motion.a>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-xs font-semibold text-stone-700 transition-colors hover:border-orange-300 hover:text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                >
                  {copyStatus === 'copied' ? (
                    <>
                      <Check size={14} className="text-emerald-600" />
                      Mensaje copiado al portapapeles
                    </>
                  ) : (
                    <>
                      <Copy size={14} />
                      Copiar texto del mensaje
                    </>
                  )}
                </button>

                <div aria-live="polite" className="min-h-4 text-center text-xs">
                  {copyStatus === 'error' && (
                    <span className="text-rose-700">
                      No se pudo copiar automáticamente; selecciona y copia el texto de arriba.
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-center border-t border-orange-200/70 pt-3 text-xs text-stone-600">
                  <a
                    href={`tel:+${WHATSAPP_NUMBER}`}
                    className="inline-flex items-center gap-1.5 font-mono font-medium transition-colors hover:text-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                  >
                    <Phone size={13} />
                    Llamar directo: {CONTACT_PHONE_DISPLAY}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};