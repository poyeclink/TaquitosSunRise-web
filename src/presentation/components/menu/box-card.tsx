"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { MenuItem } from "@/core/domain/menu/menu";
import type { Locale } from "@/core/domain/shared/locale";
import { menuContent } from "@/presentation/components/menu/menu-content";
import motion from "@/presentation/components/motion/motion.module.css";
import { formatMoney } from "@/presentation/format/money";
import { localizeHref } from "@/presentation/i18n/href";

/** Box para compartir: con tamaños (20 / 50 / 100) el precio cambia al elegir uno. */
export function BoxCard({ item, icon, locale }: { item: MenuItem; icon?: StaticImageData; locale: Locale }) {
  const { menuCopy } = menuContent[locale];
  const [size, setSize] = useState(0);
  const variants = item.variants ?? [];
  const price = variants.length ? variants[size].price : item.price;

  return (
    <article className="group flex h-full flex-col rounded-[1.75rem] bg-white p-6 text-charcoal shadow-[0_2rem_4rem_-2rem] shadow-charcoal/60 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-crimson">{item.notes ?? menuCopy.boxes.serves}</p>
          <h3 className="mt-1 text-2xl font-bold sm:text-3xl">{item.name}</h3>
        </div>
        {icon && (
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-crimson/[0.08] transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110">
            <Image src={icon} alt="" className="h-auto w-8" />
          </span>
        )}
      </div>
      {item.description && <p className="mt-3 leading-relaxed text-charcoal/85 sm:text-lg">{item.description}</p>}

      <div className="mt-auto pt-6">
        {variants.length > 0 && (
          <div role="radiogroup" aria-label={menuCopy.boxes.size} className="mb-5 grid grid-flow-col gap-1 rounded-full bg-charcoal/[0.06] p-1">
            {variants.map((variant, position) => {
              const on = position === size;
              return (
                <button
                  key={variant.label}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setSize(position)}
                  className={`rounded-full px-3 py-2 text-sm font-bold transition sm:text-base ${
                    on ? "bg-crimson text-white shadow-md shadow-crimson/30" : "text-charcoal hover:bg-white"
                  }`}
                >
                  {variant.label}
                </button>
              );
            })}
          </div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-charcoal/20 pt-5">
          <p aria-live="polite" className="text-4xl font-bold tabular-nums text-crimson sm:text-5xl">
            <span key={price.amountInCents} className={`${motion.enter} inline-block`}>
              {formatMoney(price)}
            </span>
          </p>
          <Link
            href={localizeHref(locale, "/contact#catering")}
            className="group/cta inline-flex items-center gap-2 rounded-full bg-charcoal px-5 py-3 text-sm font-bold text-white transition hover:bg-crimson"
          >
            {menuCopy.boxes.cta}
            <span aria-hidden className="transition-transform group-hover/cta:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}
