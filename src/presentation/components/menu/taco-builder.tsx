"use client";

import { useState } from "react";
import { priceSelection, type Selection } from "@/core/domain/menu/build-price";
import type { MenuItem, OptionGroup } from "@/core/domain/menu/menu";
import { formatMoney } from "@/presentation/format/money";
import type { Locale } from "@/core/domain/shared/locale";
import { menuContent } from "@/presentation/components/menu/menu-content";

/** Al empezar, cada grupo de elección única ya trae su primera opción (la base). */
const initial = (groups: readonly OptionGroup[]): Selection =>
  Object.fromEntries(groups.filter((g) => g.selection === "one").map((g) => [g.id, [g.choices[0].name]]));

const groupHint = (copy: (typeof menuContent)[Locale]["menuCopy"]["builder"], group: OptionGroup, picked: number) => {
  if (group.included !== undefined && group.extraPrice) {
    const over = picked - group.included;
    return over > 0 ? copy.extra(over, formatMoney(group.extraPrice)) : copy.included(picked, group.included);
  }
  return group.choices.some((c) => c.price) ? "" : copy.free;
};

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

  const totals = (
    <>
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-crimson">{copy.summary}</p>
      <p className="mt-1 text-3xl font-bold tabular-nums">{formatMoney(total)}</p>
    </>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_21rem] lg:gap-12">
      <div className="min-w-0">
        {/* Qué armar: desayuno o almuerzo. */}
        <div role="radiogroup" aria-label={copy.pick} className="mb-10 grid grid-cols-2 gap-3">
          {items.map((option, position) => {
            const on = position === index;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setIndex(position)}
                className={`rounded-[1.25rem] border-2 px-4 py-4 text-left transition ${
                  on ? "border-crimson bg-crimson text-white shadow-lg shadow-crimson/25" : "border-charcoal/15 hover:border-crimson"
                }`}
              >
                <span className="block text-xl font-bold sm:text-2xl">{option.name}</span>
                <span className="block text-sm">
                  {copy.from} {formatMoney(option.price)} · {option.description}
                </span>
              </button>
            );
          })}
        </div>

        <ol className="grid gap-10">
          {groups.map((group, position) => {
            const picked = selection[group.id] ?? [];
            const hint = groupHint(copy, group, picked.length);
            return (
              <li key={group.id}>
                <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span aria-hidden className="grid size-7 place-items-center rounded-full bg-charcoal text-sm font-bold text-white">
                    {position + 1}
                  </span>
                  <h3 id={`${item.id}-${group.id}`} className="text-xl font-bold">
                    {group.name}
                  </h3>
                  {hint && <span className="text-sm text-charcoal/75">{hint}</span>}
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
                        className={`rounded-full border-2 px-4 py-2 text-base font-bold transition active:scale-95 ${
                          on ? "border-crimson bg-crimson text-white" : "border-charcoal/20 bg-white hover:border-crimson hover:text-crimson"
                        }`}
                      >
                        {choice.name}
                        {choice.price && <span className="ml-1.5 font-medium opacity-90">+{formatMoney(choice.price)}</span>}
                      </button>
                    );
                  })}
                </div>
              </li>
            );
          })}
        </ol>

        {/* Móvil: el total sigue a la vista mientras se elige. */}
        <div className="sticky bottom-3 z-30 mt-10 flex items-center justify-between gap-4 rounded-full bg-charcoal px-6 py-3 text-white shadow-xl shadow-charcoal/30 lg:hidden">
          <p aria-live="polite" className="text-lg font-bold tabular-nums">
            {item.name} · {formatMoney(total)}
          </p>
          <button type="button" onClick={reset} className="text-sm font-bold underline underline-offset-4">
            {copy.reset}
          </button>
        </div>
      </div>

      {/* Escritorio: resumen fijo con lo elegido. */}
      <aside className="hidden lg:block">
        <div className="sticky top-44 rounded-[1.75rem] border-2 border-crimson bg-white p-6 shadow-[0_1.5rem_3rem_-1.5rem] shadow-crimson/40">
          <h3 className="text-2xl font-bold">{item.name}</h3>
          <div className="mt-4" aria-live="polite">
            {totals}
          </div>
          <dl className="mt-5 grid gap-3 border-t border-charcoal/15 pt-5 text-base">
            {groups.map((group) => {
              const picked = selection[group.id] ?? [];
              return (
                <div key={group.id}>
                  <dt className="text-xs font-bold uppercase tracking-[0.15em] text-charcoal/75">{group.name}</dt>
                  <dd>{picked.length ? picked.join(", ") : copy.none}</dd>
                </div>
              );
            })}
          </dl>
          <dl className="mt-5 grid gap-1 border-t border-charcoal/15 pt-5 text-base tabular-nums">
            <div className="flex justify-between">
              <dt>{copy.base}</dt>
              <dd>{formatMoney(item.price)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>{copy.extras}</dt>
              <dd>+{formatMoney({ ...item.price, amountInCents: extras })}</dd>
            </div>
          </dl>
          <button
            type="button"
            onClick={reset}
            className="mt-6 rounded-full border-2 border-charcoal/20 px-5 py-2 text-sm font-bold transition hover:border-crimson hover:text-crimson"
          >
            {copy.reset}
          </button>
          <p className="mt-4 text-sm text-charcoal/75">{copy.note}</p>
        </div>
      </aside>
      <p className="text-sm text-charcoal/75 lg:hidden">{copy.note}</p>
    </div>
  );
}
