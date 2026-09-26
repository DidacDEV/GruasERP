import { useSyncExternalStore } from "react";

// Elección del visitante sobre las cookies de Google: Google Analytics y el mapa de Google Maps.
// Se guarda en el navegador (localStorage) y la comparten el aviso de cookies (Analytics.tsx), el
// botón flotante de WhatsApp, el mapa (GoogleMapEmbed.tsx) y el botón "Configurar cookies".
// Cuando cambia, se avisa a todos con un evento, así que se actualizan sin recargar la página.

// Sin ID de Google Analytics (NEXT_PUBLIC_GA_MEASUREMENT_ID, ver .env.example) no hay aviso de
// cookies ni nada que configurar: el mapa se carga solo si se pulsa "Ver el mapa".
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export type CookieConsent = "granted" | "denied" | null; // null: todavía no ha elegido

const STORAGE_KEY = "cookie-consent";
const CHANGE_EVENT = "cookie-consent-change";

function readConsent(): CookieConsent {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null; // el navegador no deja usar localStorage (p. ej. algunos modos privados)
  }
}

function subscribe(onChange: () => void): () => void {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange); // la misma web abierta en otra pestaña
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function saveConsent(value: CookieConsent) {
  try {
    if (value === null) window.localStorage.removeItem(STORAGE_KEY);
    else window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Sin localStorage la elección no se recuerda, pero la página sigue funcionando.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

// La elección actual. `undefined` mientras todavía no se sabe (en el servidor y antes de que cargue
// el JavaScript): así no se enseña el aviso un instante a quien ya había elegido.
export function useCookieConsent(): CookieConsent | undefined {
  return useSyncExternalStore(subscribe, readConsent, () => undefined);
}

export function setCookieConsent(value: "granted" | "denied") {
  saveConsent(value);
}

// "Configurar cookies": olvida la elección para que vuelva a salir el aviso.
export function resetCookieConsent() {
  saveConsent(null);
}

// Borra las cookies de Google Analytics (_ga, _ga_...) cuando se rechazan.
// Google las guarda en el dominio principal (.gruassanfer.es), por eso se borran de las dos formas.
export function deleteAnalyticsCookies() {
  const names = document.cookie
    .split(";")
    .map((cookie) => cookie.split("=")[0].trim())
    .filter((name) => name.startsWith("_ga"));
  for (const name of names) {
    document.cookie = `${name}=; Max-Age=0; path=/`;
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${window.location.hostname}`;
  }
}
