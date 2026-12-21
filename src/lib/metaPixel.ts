declare global {
    interface Window {
        fbq?: (...args: unknown[]) => void;
    }
}

export function trackPixelEvent(event: string, params?: Record<string, unknown>) {
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
        window.fbq('track', event, params);
    }
}

/** Custom (non-standard) Pixel event, e.g. which itinerary day someone opened. */
export function trackPixelCustom(event: string, params?: Record<string, unknown>) {
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
        window.fbq('trackCustom', event, params);
    }
}
