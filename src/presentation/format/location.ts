import {
  formatAddress,
  groupHours,
  WEEKDAYS,
  type HoursGroup,
  type LocationStatus,
  type LocalMoment,
  type OpenStatus,
  type PostalAddress,
  type TimeRange,
  type Weekday,
  type WeeklyHours,
} from "@/core/domain/restaurant/location";
import type { Locale } from "@/core/domain/shared/locale";

/** Nombres de días y frases del horario en cada idioma. */
const WORDS: Record<
  Locale,
  {
    readonly short: Record<Weekday, string>;
    readonly long: Record<Weekday, string>;
    readonly through: string;
    readonly closed: string;
    readonly openNow: string;
    readonly closes: (time: string) => string;
    readonly opens: (when: string, time: string) => string;
    readonly today: string;
    readonly tomorrow: string;
    readonly onDay: (day: string) => string;
  }
> = {
  es: {
    short: { mon: "Lun", tue: "Mar", wed: "Mié", thu: "Jue", fri: "Vie", sat: "Sáb", sun: "Dom" },
    long: {
      mon: "lunes",
      tue: "martes",
      wed: "miércoles",
      thu: "jueves",
      fri: "viernes",
      sat: "sábado",
      sun: "domingo",
    },
    through: "a",
    closed: "Cerrado",
    openNow: "Abierto ahora",
    closes: (time) => `cierra a las ${time}`,
    opens: (when, time) => `abre ${when} a las ${time}`,
    today: "hoy",
    tomorrow: "mañana",
    onDay: (day) => `el ${day}`,
  },
  en: {
    short: { mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu", fri: "Fri", sat: "Sat", sun: "Sun" },
    long: {
      mon: "Monday",
      tue: "Tuesday",
      wed: "Wednesday",
      thu: "Thursday",
      fri: "Friday",
      sat: "Saturday",
      sun: "Sunday",
    },
    through: "through",
    closed: "Closed",
    openNow: "Open now",
    closes: (time) => `closes at ${time}`,
    opens: (when, time) => `opens ${when} at ${time}`,
    today: "today",
    tomorrow: "tomorrow",
    onDay: (day) => `on ${day}`,
  },
};

/** "06:00" → "6 am"; "06:30" → "6:30 am"; "14:00" → "2 pm". Igual en ambos idiomas (Houston). */
export function formatTime(time: string): string {
  const [hours, minutes] = time.split(":").map(Number);
  const suffix = hours < 12 ? "am" : "pm";
  const hour12 = hours % 12 || 12;
  return minutes ? `${hour12}:${String(minutes).padStart(2, "0")} ${suffix}` : `${hour12} ${suffix}`;
}

export function formatRange(range: TimeRange | null, locale: Locale): string {
  return range ? `${formatTime(range.opens)} – ${formatTime(range.closes)}` : WORDS[locale].closed;
}

export interface HoursRow {
  /** Corto, para mostrar: "Lun–Vie" / "Mon–Fri". */
  readonly days: string;
  /** Completo, para lectores de pantalla: "lunes a viernes" / "Monday through Friday". */
  readonly daysLong: string;
  readonly time: string;
}

const toRow = ({ from, to, range }: HoursGroup, locale: Locale): HoursRow => {
  const { short, long, through } = WORDS[locale];
  return {
    days: from === to ? short[from] : `${short[from]}–${short[to]}`,
    daysLong: from === to ? long[from] : `${long[from]} ${through} ${long[to]}`,
    time: formatRange(range, locale),
  };
};

/** Horario de la semana en filas listas para mostrar (días agrupados). */
export function hoursRows(hours: WeeklyHours, locale: Locale): HoursRow[] {
  return groupHours(hours).map((group) => toRow(group, locale));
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

/** "Abierto ahora · cierra a las 2 pm", "Closed · opens tomorrow at 6 am"… */
export function statusLabel(status: OpenStatus, locale: Locale): { readonly state: string; readonly detail: string } {
  const words = WORDS[locale];
  if (status.open) return { state: words.openNow, detail: words.closes(formatTime(status.closes)) };
  if (!status.next) return { state: words.closed, detail: "" };
  const { day, time, daysAhead } = status.next;
  const when = daysAhead === 0 ? words.today : daysAhead === 1 ? words.tomorrow : words.onDay(words.long[day]);
  return { state: words.closed, detail: words.opens(when, formatTime(time)) };
}

const SOON: Record<Locale, { badge: Record<LocationStatus, string>; soon: string }> = {
  es: { badge: { relocating: "Nos mudamos · Abre pronto", "opening-soon": "Nueva sucursal · Abre pronto" }, soon: "Abre pronto" },
  en: { badge: { relocating: "Relocating · Opening soon", "opening-soon": "New location · Opening soon" }, soon: "Opening soon" },
};

/** Insignia de una sucursal que aún no abre: "Relocating · Opening soon". */
export const soonBadge = (status: LocationStatus, locale: Locale) => SOON[locale].badge[status];
/** Texto corto para el lugar del horario o el teléfono que aún no existen. */
export const soonText = (locale: Locale) => SOON[locale].soon;

export { formatAddress };
