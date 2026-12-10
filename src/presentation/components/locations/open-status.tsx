"use client";

import { useSyncExternalStore } from "react";
import { openStatus, type WeeklyHours } from "@/core/domain/restaurant/location";
import type { Locale } from "@/core/domain/shared/locale";
import { localMoment, statusLabel } from "@/presentation/format/location";

const MINUTE = 60_000;

/** Minuto actual, compartido por todas las insignias; se actualiza cada 30 s. */
const subscribe = (onChange: () => void) => {
  const timer = window.setInterval(onChange, MINUTE / 2);
  return () => window.clearInterval(timer);
};
const currentMinute = () => Math.floor(Date.now() / MINUTE);
/** En el servidor no hay "ahora" confiable: la insignia aparece al hidratar. */
const noMinute = () => null;

/**
 * Insignia "Abierto ahora · cierra a las 2 pm" / "Cerrado · abre mañana a las 6 am",
 * calculada con la hora de Houston, no la del visitante.
 */
export function OpenStatus({ hours, locale, className = "" }: { hours: WeeklyHours; locale: Locale; className?: string }) {
  const minute = useSyncExternalStore(subscribe, currentMinute, noMinute);
  if (minute === null) return null;

  const status = openStatus(hours, localMoment(new Date(minute * MINUTE)));
  const { state, detail } = statusLabel(status, locale);

  return (
    <p
      className={`inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-bold text-charcoal shadow-lg shadow-charcoal/20 ${className}`}
    >
      <span className="relative flex size-2.5">
        {status.open && <span className="absolute inset-0 animate-ping rounded-full bg-aqua/70 motion-reduce:animate-none" />}
        <span className={`relative size-2.5 rounded-full ${status.open ? "bg-aqua" : "bg-crimson"}`} />
      </span>
      <span>
        {state}
        {detail && <span className="font-medium text-charcoal/80"> · {detail}</span>}
      </span>
    </p>
  );
}
