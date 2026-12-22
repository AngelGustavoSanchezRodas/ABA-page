'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Phone,
  Plus,
  Sparkles,
} from 'lucide-react';
import {
  consumePendingServiceSelection,
  subscribeToServiceSelection,
  type ServiceOptionId,
} from '@/lib/serviceSelection';
import { ARRIVE_CONTACT_EVENT } from '@/lib/smoothScroll';
import { button3D } from '@/lib/buttonStyles';

interface ServiceChoice {
  id: ServiceOptionId;
  label: string;
  previewName: string;
}

const SERVICE_CHOICES: ServiceChoice[] = [
  {
    id: 'web-pos',
    label: 'Software o Plataforma Web',
    previewName: 'Software o Plataforma Web',
  },
  {
    id: 'sheets',
    label: 'Sistema en Google Sheets',
    previewName: 'Sistema Operativo en Google Sheets',
  },
  {
    id: 'automatizaciones',
    label: 'Automatizaciones (WhatsApp / Google)',
    previewName: 'Automatizaciones de WhatsApp y Procesos',
  },
  {
    id: 'asesoria',
    label: 'Quiero una recomendación',
    previewName: 'una recomendación para ordenar mi operación',
  },
];

const QUICK_IDEA_CHIPS: string[] = [
  'Control de inventario y ventas',
  'Conectar WhatsApp y Google Sheets',
  'Ordenar cierres de caja',
  'Automatizar avisos y seguimiento',
];

const WHATSAPP_PHONE = '50258463811';
const WHATSAPP_DISPLAY = '+502 5846 3811';

export function ContactSection() {
  const [selectedService, setSelectedService] =
    useState<ServiceOptionId>('web-pos');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [details, setDetails] = useState('');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>(
    'idle'
  );
  const [highlightPreview, setHighlightPreview] = useState(false);
  const [nameHint, setNameHint] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const highlightTimeoutRef = useRef<number | null>(null);
  const copyTimeoutRef = useRef<number | null>(null);

  const triggerPreviewFeedback = () => {
    if (highlightTimeoutRef.current) {
      window.clearTimeout(highlightTimeoutRef.current);
    }
    setHighlightPreview(true);
    highlightTimeoutRef.current = window.setTimeout(
      () => setHighlightPreview(false),
      1200
    );
  };

  useEffect(() => {
    const pending = consumePendingServiceSelection();
    if (pending) {
      window.setTimeout(() => {
        setSelectedService(pending.serviceId);
        if (pending.presetMessage) {
          setDetails(pending.presetMessage);
        }
        triggerPreviewFeedback();
      }, 0);
    }

    const unsubscribeSelection = subscribeToServiceSelection((detail) => {
      setSelectedService(detail.serviceId);
      if (detail.presetMessage) {
        setDetails(detail.presetMessage);
      }
      triggerPreviewFeedback();
    });

    const handleArrive = () => {
      triggerPreviewFeedback();
    };

    window.addEventListener(ARRIVE_CONTACT_EVENT, handleArrive);

    return () => {
      unsubscribeSelection();
      window.removeEventListener(ARRIVE_CONTACT_EVENT, handleArrive);
      if (highlightTimeoutRef.current) {
        window.clearTimeout(highlightTimeoutRef.current);
      }
      if (copyTimeoutRef.current) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const selectedChoice = useMemo(
    () =>
      SERVICE_CHOICES.find((item) => item.id === selectedService) ??
      SERVICE_CHOICES[0],
    [selectedService]
  );

  const generatedMessage = useMemo(() => {
    const greeting = name.trim()
      ? `Hola Triple A Estudio, soy ${name.trim()}${
          company.trim() ? ` de ${company.trim()}` : ''
        }.`
      : `Hola Triple A Estudio${
          company.trim() ? `, escribo de ${company.trim()}` : ''
        }.`;

    const interest = `Me interesa: ${selectedChoice.previewName}.`;
    const body = details.trim()
      ? `\n\nLo que buscamos resolver: ${details.trim()}`
      : '\n\nMe gustaría conversar sobre cómo podemos implementarlo en mi negocio.';

    return `${greeting}\n${interest}${body}`;
  }, [name, company, selectedChoice, details]);

  const handleAddChip = (chipText: string) => {
    setDetails((prev) => {
      const trimmed = prev.trim();
      if (!trimmed) return `Necesitamos apoyo con: ${chipText.toLowerCase()}.`;
      if (trimmed.toLowerCase().includes(chipText.toLowerCase())) return prev;
      return `${trimmed} También nos interesa: ${chipText.toLowerCase()}.`;
    });
    triggerPreviewFeedback();
  };

  const handleCopyMessage = async () => {
    if (copyTimeoutRef.current) {
      window.clearTimeout(copyTimeoutRef.current);
    }
    try {
      await navigator.clipboard.writeText(generatedMessage);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }
    copyTimeoutRef.current = window.setTimeout(
      () => setCopyStatus('idle'),
      2500
    );
  };

  const handleSendWhatsApp = () => {
    if (!name.trim() && !nameHint) {
      setNameHint(true);
      nameInputRef.current?.focus();
      return;
    }

    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
      generatedMessage
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-stone-200/80 bg-[#FFFBF9] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-rose-600">
            03 · Contacto directo
          </span>
          <h2
            id="contact-heading"
            className="mt-2.5 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl"
          >
            Arma tu mensaje y platiquemos
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
            Selecciona lo que necesitas, completa un par de datos y te llevamos directo a WhatsApp con el mensaje listo para responderte personalmente.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          {/* Columna izquierda: Formulario interactivo */}
          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              handleSendWhatsApp();
            }}
            className="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7"
          >
            {/* Paso 1 */}
            <div>
              <span
                id="contact-service-label"
                className="block text-xs font-bold uppercase tracking-wider text-stone-700"
              >
                1. ¿Qué necesitas construir?
              </span>
              <div
                role="radiogroup"
                aria-labelledby="contact-service-label"
                className="mt-3 grid gap-2.5 sm:grid-cols-2"
              >
                {SERVICE_CHOICES.map((choice) => {
                  const isActive = choice.id === selectedService;
                  return (
                    <button
                      key={choice.id}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      onClick={() => {
                        setSelectedService(choice.id);
                        triggerPreviewFeedback();
                      }}
                      className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-xs font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 ${
                        isActive
                          ? '-translate-y-0.5 border-rose-500 bg-rose-50/90 text-rose-900 shadow-[0_3px_0_0_#fda4af] active:translate-y-[1px] active:shadow-[0_1px_0_0_#fda4af]'
                          : 'border-stone-200 bg-white text-stone-700 shadow-[0_2px_0_0_#e7e5e4] hover:-translate-y-0.5 hover:border-stone-300 hover:bg-stone-50 hover:shadow-[0_3px_0_0_#d6d3d1] active:translate-y-[1px] active:shadow-[0_1px_0_0_#d6d3d1]'
                      }`}
                    >
                      <span>{choice.label}</span>
                      <span
                        className={`h-2 w-2 rounded-full transition-colors ${
                          isActive ? 'bg-rose-600' : 'bg-stone-200'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Paso 2 */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-bold uppercase tracking-wider text-stone-700"
                >
                  2. Tu nombre
                </label>
                <input
                  ref={nameInputRef}
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  aria-invalid={nameHint}
                  aria-describedby={nameHint ? 'contact-name-hint' : undefined}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (nameHint) setNameHint(false);
                  }}
                  placeholder="Ej. Carlos Mendoza"
                  className={`mt-2 w-full rounded-xl border bg-stone-50/50 px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:bg-white focus:outline-none focus:ring-2 ${
                    nameHint
                      ? 'border-rose-400 focus:ring-rose-200'
                      : 'border-stone-200 focus:border-rose-500 focus:ring-rose-100'
                  }`}
                />
                {nameHint && (
                  <p
                    id="contact-name-hint"
                    role="status"
                    className="mt-1.5 text-[11px] font-medium text-rose-700"
                  >
                    Escribe tu nombre para saludarte mejor (o pulsa Enviar de nuevo para continuar).
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-company"
                  className="block text-xs font-bold uppercase tracking-wider text-stone-700"
                >
                  Negocio o empresa{' '}
                  <span className="font-normal lowercase text-stone-500">
                    (opcional)
                  </span>
                </label>
                <input
                  id="contact-company"
                  type="text"
                  autoComplete="organization"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Ej. Distribuidora El Sol"
                  className="mt-2 w-full rounded-xl border border-stone-200 bg-stone-50/50 px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-rose-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-100"
                />
              </div>
            </div>

            {/* Paso 3 */}
            <div className="mt-6">
              <label
                htmlFor="contact-details"
                className="block text-xs font-bold uppercase tracking-wider text-stone-700"
              >
                3. Cuéntame brevemente qué necesitas
              </label>
              <textarea
                id="contact-details"
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Ej. Necesitamos ordenar el registro de pedidos, controlar inventario y evitar errores al cerrar caja..."
                className="mt-2 w-full resize-none rounded-xl border border-stone-200 bg-stone-50/50 px-3.5 py-2.5 text-sm leading-relaxed text-stone-900 placeholder:text-stone-400 focus:border-rose-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-100"
              />

              {/* Chips de ideas rápidas */}
              <div className="mt-3">
                <p className="text-[11px] font-medium text-stone-500">
                  Ideas rápidas para agregar con un clic:
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {QUICK_IDEA_CHIPS.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => handleAddChip(chip)}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium ${button3D.chip}`}
                    >
                      <Plus className="h-3 w-3 text-rose-500" />
                      <span>{chip}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </form>

          {/* Columna derecha: Vista previa en tiempo real */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div
              className={`rounded-2xl border p-6 transition-all duration-300 ${
                highlightPreview
                  ? 'border-rose-400 bg-rose-50/70 shadow-md ring-2 ring-rose-200/70'
                  : 'border-rose-200/70 bg-rose-50/40'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-rose-700">
                  <Sparkles className="h-3.5 w-3.5" />
                  Vista previa del mensaje
                </span>
                <span className="text-[11px] font-medium text-stone-500">
                  Listo para enviar
                </span>
              </div>

              <div className="mt-4 whitespace-pre-line [overflow-wrap:anywhere] rounded-xl border border-stone-200/80 bg-white p-4 text-sm leading-relaxed text-stone-700 shadow-2xs">
                {generatedMessage}
              </div>

              <div className="mt-5 space-y-2.5">
                <button
                  type="button"
                  onClick={handleSendWhatsApp}
                  className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold ${button3D.primary}`}
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Enviar mensaje por WhatsApp</span>
                </button>

                <p className="px-1 text-center text-[11px] leading-relaxed text-stone-600">
                  Al continuar, se abrirá WhatsApp con el mensaje que generaste. No guardamos estos datos en el sitio; solo recibimos la información que tú decides enviarnos.
                </p>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold ${button3D.secondary}`}
                >
                  {copyStatus === 'copied' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span className="text-emerald-700">
                        Mensaje copiado al portapapeles
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-stone-400" />
                      <span>Copiar texto del mensaje</span>
                    </>
                  )}
                </button>

                <div aria-live="polite" className="min-h-4 text-center text-[11px]">
                  {copyStatus === 'error' && (
                    <span className="text-rose-700">
                      No se pudo copiar automáticamente; selecciona y copia el texto de arriba.
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-3 flex items-center justify-center gap-2 border-t border-rose-200/60 pt-4 text-xs text-stone-600">
                <Phone className="h-3.5 w-3.5 text-rose-600" />
                <span>O escríbenos directo al</span>
                <a
                  href={`https://wa.me/${WHATSAPP_PHONE}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm font-bold text-stone-900 underline decoration-rose-300 underline-offset-2 hover:text-rose-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
                >
                  {WHATSAPP_DISPLAY}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
