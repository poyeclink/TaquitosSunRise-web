import { describe, expect, it } from "vitest";
import {
  formatAddress,
  groupHours,
  openStatus,
  sharedHours,
  type Location,
  type WeeklyHours,
} from "@/core/domain/restaurant/location";

const day = (opens: string, closes: string) => ({ opens, closes });

const weekdays6to2: WeeklyHours = {
  mon: day("06:00", "14:00"),
  tue: day("06:00", "14:00"),
  wed: day("06:00", "14:00"),
  thu: day("06:00", "14:00"),
  fri: day("06:00", "14:00"),
  sat: day("07:00", "14:00"),
  sun: day("08:00", "14:00"),
};

const location = (id: string, hours: WeeklyHours | null): Location => ({
  id,
  name: id,
  address: { street: "1 Main St", city: "Houston", state: "TX", zip: "77000" },
  phone: "(000) 000-0000",
  hours,
  coordinates: { lat: 29.76, lng: -95.37 },
});

describe("groupHours", () => {
  it("junta los días seguidos con el mismo horario", () => {
    expect(groupHours(weekdays6to2)).toEqual([
      { from: "mon", to: "fri", range: day("06:00", "14:00") },
      { from: "sat", to: "sat", range: day("07:00", "14:00") },
      { from: "sun", to: "sun", range: day("08:00", "14:00") },
    ]);
  });

  it("separa un día distinto en medio de la semana y marca los días cerrados", () => {
    const hours = { ...weekdays6to2, wed: null };
    expect(groupHours(hours).map((g) => [g.from, g.to, g.range])).toEqual([
      ["mon", "tue", day("06:00", "14:00")],
      ["wed", "wed", null],
      ["thu", "fri", day("06:00", "14:00")],
      ["sat", "sat", day("07:00", "14:00")],
      ["sun", "sun", day("08:00", "14:00")],
    ]);
  });
});

describe("sharedHours", () => {
  it("devuelve el horario si todas las sucursales abren igual", () => {
    expect(sharedHours([location("a", weekdays6to2), location("b", { ...weekdays6to2 })])).toEqual(weekdays6to2);
  });

  it("devuelve null si alguna sucursal tiene otro horario", () => {
    const other = { ...weekdays6to2, fri: day("06:00", "15:00") };
    expect(sharedHours([location("a", weekdays6to2), location("b", other)])).toBeNull();
  });

  it("devuelve null sin sucursales", () => {
    expect(sharedHours([])).toBeNull();
  });

  it("devuelve null si alguna sucursal aún no tiene horario", () => {
    expect(sharedHours([location("a", weekdays6to2), location("b", null)])).toBeNull();
    expect(sharedHours([location("a", null), location("b", weekdays6to2)])).toBeNull();
  });
});

describe("formatAddress", () => {
  it("arma la dirección en una línea", () => {
    expect(formatAddress({ street: "3425 FM 2920, Ste 100", city: "Spring", state: "TX", zip: "77388" })).toBe(
      "3425 FM 2920, Ste 100, Spring, TX 77388",
    );
  });
});

describe("openStatus", () => {
  const at = (dayName: "mon" | "fri" | "sat" | "sun", time: string) => {
    const [h, m] = time.split(":").map(Number);
    return { day: dayName, minutes: h * 60 + m };
  };

  it("abierta dentro del horario, con la hora de cierre", () => {
    expect(openStatus(weekdays6to2, at("mon", "09:15"))).toEqual({ open: true, closes: "14:00" });
  });

  it("antes de abrir: abre hoy más tarde", () => {
    expect(openStatus(weekdays6to2, at("sat", "06:00"))).toEqual({
      open: false,
      next: { day: "sat", time: "07:00", daysAhead: 0 },
    });
  });

  it("la hora de cierre ya cuenta como cerrado y pasa al día siguiente", () => {
    expect(openStatus(weekdays6to2, at("sat", "14:00"))).toEqual({
      open: false,
      next: { day: "sun", time: "08:00", daysAhead: 1 },
    });
  });

  it("salta los días que no abre y da la vuelta a la semana", () => {
    const weekendsOff = { ...weekdays6to2, sat: null, sun: null };
    expect(openStatus(weekendsOff, at("fri", "15:00"))).toEqual({
      open: false,
      next: { day: "mon", time: "06:00", daysAhead: 3 },
    });
  });

  it("sin ningún día abierto no hay próxima apertura", () => {
    const closed = Object.fromEntries(Object.keys(weekdays6to2).map((d) => [d, null])) as unknown as WeeklyHours;
    expect(openStatus(closed, at("mon", "10:00"))).toEqual({ open: false, next: null });
  });
});
