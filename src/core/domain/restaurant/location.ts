/**
 * Sucursales del restaurante: cada una con su dirección, su teléfono y su horario.
 * Los datos vienen del cliente (ver docs/brand/05-pendientes.md); nunca se inventan.
 */

export const WEEKDAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;
export type Weekday = (typeof WEEKDAYS)[number];

/** Horas en formato 24 h, "HH:MM". */
export interface TimeRange {
  readonly opens: string;
  readonly closes: string;
}

/** Horario de la semana. `null` = ese día no abre. */
export type WeeklyHours = Readonly<Record<Weekday, TimeRange | null>>;

export interface PostalAddress {
  readonly street: string;
  readonly city: string;
  readonly state: string;
  readonly zip: string;
}

/** Punto en el mapa (grados decimales, WGS 84). */
export interface GeoPoint {
  readonly lat: number;
  readonly lng: number;
}

/** Sucursal que aún no abre: se muda a una nueva dirección o es nueva. Sin estado = abierta. */
export type LocationStatus = "relocating" | "opening-soon";

export interface Location {
  readonly id: string;
  /** Nombre corto con el que el cliente identifica la sucursal, p. ej. "Spring". */
  readonly name: string;
  readonly address: PostalAddress;
  /** Teléfono tal como se muestra, p. ej. "(281) 528-2181". `null` = el cliente aún no lo entrega. */
  readonly phone: string | null;
  /** `null` = el cliente aún no entrega el horario (la UI muestra un TODO, nunca un horario inventado). */
  readonly hours: WeeklyHours | null;
  readonly coordinates: GeoPoint;
  /** Si está presente, la UI muestra "Abre pronto" en vez del horario y el estado abierto/cerrado. */
  readonly status?: LocationStatus;
}

/** Días consecutivos que comparten el mismo horario. */
export interface HoursGroup {
  readonly from: Weekday;
  readonly to: Weekday;
  readonly range: TimeRange | null;
}

const sameRange = (a: TimeRange | null, b: TimeRange | null) =>
  a === b || (a !== null && b !== null && a.opens === b.opens && a.closes === b.closes);

/** Agrupa los días seguidos con el mismo horario (lun–vie, sáb, dom…). */
export function groupHours(hours: WeeklyHours): HoursGroup[] {
  const groups: HoursGroup[] = [];
  for (const day of WEEKDAYS) {
    const last = groups.at(-1);
    if (last && sameRange(last.range, hours[day])) {
      groups[groups.length - 1] = { ...last, to: day };
    } else {
      groups.push({ from: day, to: day, range: hours[day] });
    }
  }
  return groups;
}

/** El horario común si todas las sucursales abren igual; `null` si alguna difiere o no tiene horario. */
export function sharedHours(locations: readonly Location[]): WeeklyHours | null {
  const [first, ...rest] = locations;
  const base = first?.hours;
  if (!base) return null;
  const allSame = rest.every(({ hours }) => hours !== null && WEEKDAYS.every((day) => sameRange(hours[day], base[day])));
  return allSame ? base : null;
}

/** Dirección en una línea, lista para mostrar o buscar en mapas. */
export function formatAddress({ street, city, state, zip }: PostalAddress): string {
  return `${street}, ${city}, ${state} ${zip}`;
}

/** Momento en la hora local de la sucursal: día y minutos desde la medianoche. */
export interface LocalMoment {
  readonly day: Weekday;
  readonly minutes: number;
}

/** Abierto hasta `closes`, o cerrado hasta la próxima apertura (`null` si no abre ningún día). */
export type OpenStatus =
  | { readonly open: true; readonly closes: string }
  | { readonly open: false; readonly next: { readonly day: Weekday; readonly time: string; readonly daysAhead: number } | null };

const toMinutes = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

/** ¿Está abierta ahora? Si no, cuándo vuelve a abrir (hoy más tarde o en los próximos días). */
export function openStatus(hours: WeeklyHours, { day, minutes }: LocalMoment): OpenStatus {
  const today = hours[day];
  if (today && minutes >= toMinutes(today.opens) && minutes < toMinutes(today.closes)) {
    return { open: true, closes: today.closes };
  }
  const start = WEEKDAYS.indexOf(day);
  for (let ahead = 0; ahead <= WEEKDAYS.length; ahead++) {
    const next = WEEKDAYS[(start + ahead) % WEEKDAYS.length];
    const range = hours[next];
    if (range && (ahead > 0 || minutes < toMinutes(range.opens))) {
      return { open: false, next: { day: next, time: range.opens, daysAhead: ahead } };
    }
  }
  return { open: false, next: null };
}
