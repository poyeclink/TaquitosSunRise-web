import {
  formatAddress,
  groupHours,
  WEEKDAYS,
  type HoursGroup,
  type LocalMoment,
  type OpenStatus,
  type PostalAddress,
  type TimeRange,
  type Weekday,
  type WeeklyHours,
} from "@/core/domain/restaurant/location";

const DAY_SHORT: Record<Weekday, string> = {
  mon: "Lun",
  tue: "Mar",
  wed: "Mié",
  thu: "Jue",
  fri: "Vie",
  sat: "Sáb",
  sun: "Dom",
};

const DAY_LONG: Record<Weekday, string> = {
  mon: "lunes",
  tue: "martes",
  wed: "miércoles",
  thu: "jueves",
  fri: "viernes",
  sat: "sábado",
  sun: "domingo",
};

/** "06:00" → "6 am"; "06:30" → "6:30 am"; "14:00" → "2 pm". */
export function formatTime(time: string): string {
  const [hours, minutes] = time.split(":").map(Number);
  const suffix = hours < 12 ? "am" : "pm";
  const hour12 = hours % 12 || 12;
  return minutes ? `${hour12}:${String(minutes).padStart(2, "0")} ${suffix}` : `${hour12} ${suffix}`;
}

export function formatRange(range: TimeRange | null): string {
  return range ? `${formatTime(range.opens)} – ${formatTime(range.closes)}` : "Cerrado";
}

export interface HoursRow {
  /** Corto, para mostrar: "Lun–Vie". */
  readonly days: string;
  /** Completo, para lectores de pantalla: "lunes a viernes". */
  readonly daysLong: string;
  readonly time: string;
}

const toRow = ({ from, to, range }: HoursGroup): HoursRow => ({
  days: from === to ? DAY_SHORT[from] : `${DAY_SHORT[from]}–${DAY_SHORT[to]}`,
  daysLong: from === to ? DAY_LONG[from] : `${DAY_LONG[from]} a ${DAY_LONG[to]}`,
  time: formatRange(range),
});

/** Horario de la semana en filas listas para mostrar (días agrupados). */
export function hoursRows(hours: WeeklyHours): HoursRow[] {
  return groupHours(hours).map(toRow);
}

export function telHref(phone: string): string {
  return `tel:+1${phone.replace(/\D/g, "")}`;
}

export function mapsHref(address: PostalAddress): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Sunrise Taquitos, ${formatAddress(address)}`)}`;
}

/** Las sucursales están en el área de Houston. */
export const LOCATIONS_TIME_ZONE = "America/Chicago";

/** Día y minutos de `date` en la zona de las sucursales, sin importar la del visitante. */
export function localMoment(date: Date, timeZone = LOCATIONS_TIME_ZONE): LocalMoment {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? "";
  const day = WEEKDAYS.find((d) => d === part("weekday").toLowerCase()) ?? "mon";
  return { day, minutes: Number(part("hour")) * 60 + Number(part("minute")) };
}

/** "Abierto · cierra a las 2 pm", "Cerrado · abre mañana a las 6 am"… */
export function statusLabel(status: OpenStatus): { readonly state: string; readonly detail: string } {
  if (status.open) return { state: "Abierto ahora", detail: `cierra a las ${formatTime(status.closes)}` };
  if (!status.next) return { state: "Cerrado", detail: "" };
  const { day, time, daysAhead } = status.next;
  const when = daysAhead === 0 ? "hoy" : daysAhead === 1 ? "mañana" : `el ${DAY_LONG[day]}`;
  return { state: "Cerrado", detail: `abre ${when} a las ${formatTime(time)}` };
}

export { formatAddress };
