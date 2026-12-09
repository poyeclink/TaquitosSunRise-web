"use client";

import Link from "next/link";
import { useState } from "react";
import type { MenuItem } from "@/core/domain/menu/menu";
import { formatMoney } from "@/presentation/format/money";
import type { Locale } from "@/core/domain/shared/locale";
import { menuContent } from "@/presentation/components/menu/menu-content";
import { localizeHref } from "@/presentation/i18n/href";

/** Box para compartir: con tamaños (20 / 50 / 100) el precio cambia al elegir uno. */
export function BoxCard({ item, locale }: { item: MenuItem; locale: Locale }) {
  const { menuCopy } = menuContent[locale];
  const [size, setSize] = useState(0);
  const variants = item.variants ?? [];
  const price = variants.length ? variants[size].price : item.price;

  return (
    <article className="flex flex-col rounded-[1.75rem] border-2 border-charcoal/10 bg-white p-6 shadow-[0_1.5rem_3rem_-2rem] shadow-charcoal/30 sm:p-8">
      <h3 className="text-2xl font-bold sm:text-3xl">{item.name}</h3>
      {item.notes && <p className="mt-1 text-sm font-bold uppercase tracking-[0.15em] text-crimson">{item.notes}</p>}
      {item.description && <p className="mt-3 text-lg leading-relaxed">{item.description}</p>}

      <div className="mt-auto pt-6">
        {variants.length > 0 && (
          <div role="radiogroup" aria-label={menuCopy.boxes.size} className="mb-4 flex flex-wrap gap-2">
            {variants.map((variant, position) => {
              const on = position === size;
              return (
                <button
                  key={variant.label}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setSize(position)}
                  className={`rounded-full border-2 px-4 py-2 text-base font-bold transition ${
                    on ? "border-crimson bg-crimson text-white" : "border-charcoal/20 hover:border-crimson hover:text-crimson"
                  }`}
                >
                  {variant.label}
                </button>
              );
            })}
          </div>
        )}
        <div className="flex items-end justify-between gap-4">
          <p aria-live="polite" className="text-4xl font-bold tabular-nums text-crimson">
            {formatMoney(price)}
          </p>
          <Link href={localizeHref(locale, "/contact")} className="text-base font-bold underline decoration-crimson decoration-2 underline-offset-4 hover:text-crimson">
            {menuCopy.boxes.cta} →
          </Link>
        </div>
      </div>
    </article>
  );
}
