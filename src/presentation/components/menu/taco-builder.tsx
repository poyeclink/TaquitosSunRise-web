"use client";

import Image from "next/image";
import { useState } from "react";
import { priceSelection, type Selection } from "@/core/domain/menu/build-price";
import type { MenuItem, OptionGroup } from "@/core/domain/menu/menu";
import type { Locale } from "@/core/domain/shared/locale";
import { menuContent } from "@/presentation/components/menu/menu-content";
import motion from "@/presentation/components/motion/motion.module.css";
import { formatMoney } from "@/presentation/format/money";
import iconoHuevo from "@brand/iconos/icono-huevo.svg";
import iconoTaco from "@brand/iconos/icono-taco.svg";

/** Ícono por platillo armable (desayuno: huevo; el resto: taco). */
const itemIcon = (item: MenuItem) => (/breakfast/i.test(item.id) ? iconoHuevo : iconoTaco);

/** Al empezar, cada grupo de elección única ya trae su primera opción (la base). */
const initial = (groups: readonly OptionGroup[]): Selection =>
  Object.fromEntries(groups.filter((g) => g.selection === "one").map((g) => [g.id, [g.choices[0].name]]));

type BuilderCopy = (typeof menuContent)[Locale]["menuCopy"]["builder"];

const groupHint = (copy: BuilderCopy, group: OptionGroup, picked: number) => {
  if (group.included !== undefined && group.extraPrice) {
    const over = picked - group.included;
    return over > 0 ? copy.extra(over, formatMoney(group.extraPrice)) : copy.included(picked, group.included);
  }
  return group.choices.some((c) => c.price) ? "" : copy.free;
};

function Check({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden
      className={`grid size-5 shrink-0 place-items-center rounded-full text-[0.7rem] leading-none transition ${
        on ? "bg-white text-crimson" : "border-2 border-charcoal/20"
      }`}
    >
      {on ? "✓" : ""}
    </span>
  );
}

/**
 * Armador interactivo: elegir base, rellenos, toppings y extras con el precio en vivo.
 * Es informativo (no hay carrito); usa la misma regla de precio que el dominio.
 */
export function TacoBuilder({ items, locale }: { items: readonly MenuItem[]; locale: Locale }) {
  const copy = menuContent[locale].menuCopy.builder;
  const [index, setIndex] = useState(0);
  const [picks, setPicks] = useState<Record<string, Selection>>({});

  const item = items[index];
  const groups = item.optionGroups ?? [];
  const selection = picks[item.id] ?? initial(groups);
  const total = priceSelection(item.price, groups, selection);
  const extras = total.amountInCents - item.price.amountInCents;

  const update = (group: OptionGroup, name: string) => {
    const current = selection[group.id] ?? [];
    const next =
      group.selection === "one" ? [name] : current.includes(name) ? current.filter((n) => n !== name) : [...current, name];
    setPicks((prev) => ({ ...prev, [item.id]: { ...selection, [group.id]: next } }));
  };
  const reset = () => setPicks((prev) => ({ ...prev, [item.id]: initial(groups) }));

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_22rem] lg:gap-10">
      <div className="min-w-0">
        {/* Qué armar: desayuno o almuerzo. */}
        <div role="radiogroup" aria-label={copy.pick} className="mb-8 grid gap-3 sm:grid-cols-2">
          {items.map((option, position) => {
            const on = position === index;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setIndex(position)}
                className={`group flex items-center gap-4 rounded-[1.5rem] p-4 text-left transition sm:p-5 ${
                  on
                    ? "bg-crimson text-white shadow-xl shadow-crimson/30"
                    : "bg-white text-charcoal shadow-[0_1rem_2rem_-1.5rem] shadow-charcoal/40 ring-1 ring-charcoal/10 hover:ring-crimson/40"
                }`}
              >
                <span
                  className={`grid size-14 shrink-0 place-items-center rounded-full bg-white transition-transform duration-500 ${
                    on ? "scale-105" : "bg-crimson/[0.08] group-hover:-rotate-12"
                  }`}
                >
                  <Image src={itemIcon(option)} alt="" className="h-auto w-8" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xl font-bold sm:text-2xl">{option.name}</span>
                  <span className={`block text-sm ${on ? "text-white/90" : "text-charcoal/80"}`}>
                    {copy.from} <strong className="tabular-nums">{formatMoney(option.price)}</strong> · {option.description}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <ol className="grid gap-4">
          {groups.map((group, position) => {
            const picked = selection[group.id] ?? [];
            const hint = groupHint(copy, group, picked.length);
            const over = group.included !== undefined && picked.length > group.included;
            return (
              <li key={group.id} className="rounded-[1.5rem] bg-white p-5 shadow-[0_1rem_2rem_-1.75rem] shadow-charcoal/40 ring-1 ring-charcoal/10 sm:p-6">
                <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span aria-hidden className="grid size-9 place-items-center rounded-full bg-crimson text-base font-bold text-white">
                    {position + 1}
                  </span>
                  <h3 id={`${item.id}-${group.id}`} className="text-xl font-bold sm:text-2xl">
                    {group.name}
                  </h3>
                  {hint && (
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.1em] ${
                        over ? "bg-crimson/10 text-crimson" : "bg-charcoal/[0.06] text-charcoal/85"
                      }`}
                    >
                      {hint}
                    </span>
                  )}
                </div>
                <div
                  role={group.selection === "one" ? "radiogroup" : "group"}
                  aria-labelledby={`${item.id}-${group.id}`}
                  className="flex flex-wrap gap-2"
                >
                  {group.choices.map((choice) => {
                    const on = picked.includes(choice.name);
                    return (
                      <button
                        key={choice.name}
                        type="button"
                        {...(group.selection === "one" ? { role: "radio", "aria-checked": on } : { "aria-pressed": on })}
                        onClick={() => update(group, choice.name)}
                        className={`inline-flex items-center gap-2 rounded-full py-2 pl-2.5 pr-4 text-base font-bold transition active:scale-95 ${
                          on
                            ? "bg-crimson text-white shadow-md shadow-crimson/25"
                            : "bg-charcoal/[0.04] text-charcoal ring-1 ring-charcoal/15 hover:bg-crimson/[0.06] hover:text-crimson hover:ring-crimson/40"
                        }`}
                      >
                        <Check on={on} />
                        {choice.name}
                        {choice.price && <span className="font-medium opacity-90">+{formatMoney(choice.price)}</span>}
                      </button>
                    );
                  })}
                </div>
              </li>
            );
          })}
        </ol>

        {/* Móvil: el total sigue a la vista mientras se elige. */}
        <div className="sticky bottom-3 z-30 mt-8 flex items-center justify-between gap-4 rounded-full bg-charcoal py-2 pl-2 pr-5 text-white shadow-xl shadow-charcoal/40 lg:hidden">
          <p aria-live="polite" className="flex min-w-0 items-center gap-3 font-bold">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white">
              <Image src={itemIcon(item)} alt="" className="h-auto w-6" />
            </span>
            <span className="truncate">{item.name}</span>
            <span key={total.amountInCents} className={`${motion.enter} text-xl tabular-nums`}>
              {formatMoney(total)}
            </span>
          </p>
          <button type="button" onClick={reset} className="shrink-0 text-sm font-bold underline underline-offset-4">
            {copy.reset}
          </button>
        </div>
      </div>

      {/* Escritorio: ticket fijo con lo elegido. */}
      <aside className="hidden lg:block">
        <div className="sticky top-44 overflow-hidden rounded-[1.75rem] bg-white shadow-[0_2rem_4rem_-2rem] shadow-charcoal/50 ring-1 ring-charcoal/10">
          <div className="relative bg-crimson px-6 pb-6 pt-5 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/90">{copy.summary}</p>
            <div className="mt-2 flex items-center justify-between gap-3">
              <h3 className="text-2xl font-bold">{item.name}</h3>
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white">
                <Image src={itemIcon(item)} alt="" className="h-auto w-7" />
              </span>
            </div>
            <p aria-live="polite" className="mt-3 text-5xl font-bold tabular-nums">
              <span key={total.amountInCents} className={`${motion.enter} inline-block`}>
                {formatMoney(total)}
              </span>
            </p>
            {/* Borde de ticket. */}
            <span
              aria-hidden
              className="absolute inset-x-0 -bottom-2 h-4 bg-[radial-gradient(circle_at_0.5rem_0,transparent_0.45rem,var(--color-white)_0.5rem)] bg-[length:1rem_1rem] bg-repeat-x"
            />
          </div>
          <div className="px-6 pb-6 pt-6">
            <dl className="grid gap-3 text-base">
              {groups.map((group) => {
                const picked = selection[group.id] ?? [];
                return (
                  <div key={group.id}>
                    <dt className="text-xs font-bold uppercase tracking-[0.15em] text-charcoal/80">{group.name}</dt>
                    <dd className={picked.length ? "font-medium" : "text-charcoal/70"}>{picked.length ? picked.join(", ") : copy.none}</dd>
                  </div>
                );
              })}
            </dl>
            <dl className="mt-5 grid gap-1 border-t border-dashed border-charcoal/25 pt-5 text-base tabular-nums">
              <div className="flex justify-between">
                <dt>{copy.base}</dt>
                <dd>{formatMoney(item.price)}</dd>
              </div>
              <div className="flex justify-between">
                <dt>{copy.extras}</dt>
                <dd>+{formatMoney({ ...item.price, amountInCents: extras })}</dd>
              </div>
              <div className="mt-2 flex justify-between border-t border-charcoal/15 pt-2 text-lg font-bold">
                <dt>{copy.total}</dt>
                <dd className="text-crimson">{formatMoney(total)}</dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={reset}
              className="mt-6 w-full rounded-full border-2 border-charcoal/15 px-5 py-2.5 text-sm font-bold transition hover:border-crimson hover:text-crimson"
            >
              {copy.reset}
            </button>
            <p className="mt-4 text-sm text-charcoal/75">{copy.note}</p>
          </div>
        </div>
      </aside>
      <p className="text-sm text-charcoal/75 lg:hidden">{copy.note}</p>
    </div>
  );
}
