import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { button3D } from '@/lib/buttonStyles';
import { buildWhatsAppWebUrl, WHATSAPP_DISPLAY } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Privacidad y Términos',
  description:
    'Política de Privacidad y Aviso Legal de Triple A Estudio. Conoce cómo protegemos tu privacidad y qué datos técnicos procesamos.',
  alternates: {
    canonical: '/privacidad',
  },
};

export default function PrivacidadPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[#FFFBF9] pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="mx-auto max-w-3xl px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-stone-600 transition-colors hover:text-rose-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Volver al inicio</span>
        </Link>

        <header className="mt-6 border-b border-stone-200/80 pb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-rose-600">
            Transparencia y legal
          </p>
          <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
            Política de Privacidad y Aviso Legal
          </h1>
          <p className="mt-3 text-sm text-stone-500">
            Triple A Estudio · Última actualización: 22 de diciembre de 2026
          </p>
        </header>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-stone-700 sm:text-base">
          <section aria-labelledby="priv-1">
            <h2 id="priv-1" className="text-lg font-bold text-stone-900">
              1. Responsable
            </h2>
            <p className="mt-2">
              <strong>Triple A Estudio</strong> (<span className="font-mono text-sm">tripleaestudio.gua.gt</span>), dedicado al desarrollo de software y plataformas web a la medida, sistemas operativos en Google Sheets y automatizaciones de procesos con WhatsApp y herramientas de Google.
            </p>
          </section>

          <section aria-labelledby="priv-2">
            <h2 id="priv-2" className="text-lg font-bold text-stone-900">
              2. Información que tratamos
            </h2>
            <p className="mt-2">
              Este sitio <strong>no cuenta con registro de usuarios, pasarelas de pago ni bases de datos</strong> para almacenar información personal de los visitantes. No almacenamos ni vendemos tus datos personales; únicamente procesamos la información técnica mínima necesaria para mostrar el sitio y los datos que tú decides enviarnos <strong>de forma voluntaria</strong> al iniciar una conversación directa por WhatsApp.
            </p>
          </section>

          <section aria-labelledby="priv-3">
            <h2 id="priv-3" className="text-lg font-bold text-stone-900">
              3. Cookies y datos técnicos
            </h2>
            <p className="mt-2">
              Para cargar y mostrar la página de forma segura, nuestro proveedor de infraestructura o red puede procesar temporalmente datos técnicos mínimos (como dirección IP, tipo de navegador o almacenamiento técnico estrictamente necesario). No utilizamos cookies publicitarias ni cedemos o vendemos datos a terceros. Guardamos tu elección del aviso inicial en el navegador (<span className="font-mono text-sm">localStorage</span>) y, si en el futuro se incorporan herramientas opcionales de analítica, solo se activarán si pulsas <strong>&ldquo;Aceptar&rdquo;</strong>.
            </p>
          </section>

          <section aria-labelledby="priv-4">
            <h2 id="priv-4" className="text-lg font-bold text-stone-900">
              4. Naturaleza de la información y propiedad intelectual
            </h2>
            <p className="mt-2">
              Las descripciones, tiempos estimados, demostraciones y ejemplos mostrados en este sitio son de carácter informativo y no constituyen un contrato vinculante hasta que exista una cotización aprobada por ambas partes. Todos los diseños, sistemas, automatizaciones y demostraciones son propiedad de <strong>Triple A Estudio</strong> y se entregan o licencian según el acuerdo con cada cliente; queda prohibida su reventa o distribución sin autorización previa.
            </p>
          </section>

          <section aria-labelledby="priv-5">
            <h2 id="priv-5" className="text-lg font-bold text-stone-900">
              5. Jurisdicción
            </h2>
            <p className="mt-2">
              Este aviso se rige por las leyes aplicables en la República de Guatemala.
            </p>
          </section>

          <section aria-labelledby="priv-6">
            <h2 id="priv-6" className="text-lg font-bold text-stone-900">
              6. Contacto
            </h2>
            <p className="mt-2">
              Para cualquier consulta o solicitud relacionada con tu información, puedes escribirnos directamente por WhatsApp al{' '}
              <a
                href={buildWhatsAppWebUrl('Hola Triple A Estudio, tengo una consulta sobre privacidad o términos.')}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-rose-700 underline decoration-rose-300 underline-offset-2 hover:text-rose-800"
              >
                {WHATSAPP_DISPLAY}
              </a>
              .
            </p>
          </section>
        </div>

        <div className="mt-12 rounded-2xl border border-stone-200/90 bg-white p-6 shadow-xs sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <p className="text-sm font-bold text-stone-900">
              ¿Listo para conversar sobre tu proyecto?
            </p>
            <p className="mt-1 text-xs text-stone-600">
              Escríbenos directo por WhatsApp sin formularios intermedios.
            </p>
          </div>
          <a
            href={buildWhatsAppWebUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-4 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-semibold sm:mt-0 ${button3D.primary}`}
          >
            <MessageCircle className="h-4 w-4" />
            <span>Escribir por WhatsApp</span>
          </a>
        </div>
      </div>
    </main>
  );
}
