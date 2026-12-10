import { describe, expect, it } from "vitest";
import { formatTime, hoursRows, localMoment, mapsHref, statusLabel, telHref } from "@/presentation/format/location";

describe("formatTime", () => {
  it.each([
    ["06:00", "6 am"],
    ["06:30", "6:30 am"],
    ["12:00", "12 pm"],
    ["14:00", "2 pm"],
    ["00:00", "12 am"],
  ])("%s → %s", (input, expected) => {
    expect(formatTime(input)).toBe(expected);
  });
});

describe("hoursRows", () => {
  const at = (opens: string, closes: string) => ({ opens, closes });
  const week = {
    mon: at("06:00", "14:00"),
    tue: at("06:00", "14:00"),
    wed: at("06:00", "14:00"),
    thu: at("06:00", "14:00"),
    fri: at("06:00", "15:00"),
    sat: at("06:30", "15:00"),
    sun: null,
  };

  it("agrupa días y nombra el rango completo para lectores de pantalla", () => {
    expect(hoursRows(week, "es")).toEqual([
      { days: "Lun–Jue", daysLong: "lunes a jueves", time: "6 am – 2 pm" },
      { days: "Vie", daysLong: "viernes", time: "6 am – 3 pm" },
      { days: "Sáb", daysLong: "sábado", time: "6:30 am – 3 pm" },
      { days: "Dom", daysLong: "domingo", time: "Cerrado" },
    ]);
  });

  it("en inglés usa los nombres de los días en inglés", () => {
    expect(hoursRows(week, "en")).toEqual([
      { days: "Mon–Thu", daysLong: "Monday through Thursday", time: "6 am – 2 pm" },
      { days: "Fri", daysLong: "Friday", time: "6 am – 3 pm" },
      { days: "Sat", daysLong: "Saturday", time: "6:30 am – 3 pm" },
      { days: "Sun", daysLong: "Sunday", time: "Closed" },
    ]);
  });
});

describe("enlaces", () => {
  it("arma el enlace para llamar con código de país", () => {
    expect(telHref("(281) 528-2181")).toBe("tel:+12815282181");
  });

  it("busca la sucursal por nombre y dirección en Google Maps", () => {
    expect(mapsHref({ street: "3425 FM 2920", city: "Spring", state: "TX", zip: "77388" })).toBe(
      "https://www.google.com/maps/search/?api=1&query=Sunrise%20Taquitos%2C%203425%20FM%202920%2C%20Spring%2C%20TX%2077388",
    );
  });
});

describe("localMoment", () => {
  it("usa la hora de Houston aunque el visitante esté en otra zona", () => {
    // 2026-12-09 15:30 UTC = miércoles 9:30 am en Houston (CST, UTC−6).
    expect(localMoment(new Date("2026-12-09T15:30:00Z"))).toEqual({ day: "wed", minutes: 9 * 60 + 30 });
  });

  it("la medianoche cuenta como 0 minutos", () => {
    expect(localMoment(new Date("2026-12-10T06:00:00Z"))).toEqual({ day: "thu", minutes: 0 });
  });
});

describe("statusLabel", () => {
  it.each([
    [{ open: true, closes: "14:00" } as const, "Abierto ahora", "cierra a las 2 pm"],
    [{ open: false, next: { day: "sat", time: "06:30", daysAhead: 0 } } as const, "Cerrado", "abre hoy a las 6:30 am"],
    [{ open: false, next: { day: "sun", time: "07:00", daysAhead: 1 } } as const, "Cerrado", "abre mañana a las 7 am"],
    [{ open: false, next: { day: "mon", time: "06:00", daysAhead: 3 } } as const, "Cerrado", "abre el lunes a las 6 am"],
  ])("%o", (status, state, detail) => {
    expect(statusLabel(status, "es")).toEqual({ state, detail });
  });

  it.each([
    [{ open: true, closes: "14:00" } as const, "Open now", "closes at 2 pm"],
    [{ open: false, next: { day: "sun", time: "07:00", daysAhead: 1 } } as const, "Closed", "opens tomorrow at 7 am"],
    [{ open: false, next: { day: "mon", time: "06:00", daysAhead: 3 } } as const, "Closed", "opens on Monday at 6 am"],
  ])("en inglés: %o", (status, state, detail) => {
    expect(statusLabel(status, "en")).toEqual({ state, detail });
  });
});
