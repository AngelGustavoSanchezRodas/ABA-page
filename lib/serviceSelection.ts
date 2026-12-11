export type ServiceOptionId = 'web-pos' | 'sheets' | 'automatizaciones' | 'asesoria';

export interface ServiceSelectionDetail {
  serviceId: ServiceOptionId;
  presetMessage?: string;
}

const SERVICE_SELECT_EVENT = 'triplea:select-service';
const STORAGE_KEY = 'triplea_selected_service';

export function dispatchServiceSelection(detail: ServiceSelectionDetail): void {
  if (typeof window === 'undefined') return;

  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(detail));
  } catch {
    // Ignorar errores de almacenamiento privado
  }

  window.dispatchEvent(
    new CustomEvent<ServiceSelectionDetail>(SERVICE_SELECT_EVENT, { detail })
  );
}

export function subscribeToServiceSelection(
  callback: (detail: ServiceSelectionDetail) => void
): () => void {
  if (typeof window === 'undefined') return () => {};

  const handler = (event: Event) => {
    const customEvent = event as CustomEvent<ServiceSelectionDetail>;
    if (customEvent.detail) {
      callback(customEvent.detail);
    }
  };

  window.addEventListener(SERVICE_SELECT_EVENT, handler);
  return () => window.removeEventListener(SERVICE_SELECT_EVENT, handler);
}

export function consumePendingServiceSelection(): ServiceSelectionDetail | null {
  if (typeof window === 'undefined') return null;

  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    sessionStorage.removeItem(STORAGE_KEY);
    return JSON.parse(raw) as ServiceSelectionDetail;
  } catch {
    return null;
  }
}
