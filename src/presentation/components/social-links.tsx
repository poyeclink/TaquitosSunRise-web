import type { SocialLink, SocialNetwork } from "@/core/domain/restaurant/restaurant";
import type { Locale } from "@/core/domain/shared/locale";

const NAMES: Record<SocialNetwork, string> = { facebook: "Facebook", instagram: "Instagram" };

const LABELS: Record<Locale, { list: string; link: (network: string, handle: string) => string }> = {
  es: { list: "Redes sociales", link: (network, handle) => `Sunrise Taquitos en ${network} (${handle}), se abre en otra pestaña` },
  en: { list: "Social media", link: (network, handle) => `Sunrise Taquitos on ${network} (${handle}), opens in a new tab` },
};

/** Glifos simples de cada red: heredan el color del texto (`currentColor`). */
function SocialIcon({ network }: { network: SocialNetwork }) {
  if (network === "facebook") {
    return (
      <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-current">
        <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.5V21h3Z" />
      </svg>
    );
  }
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-none stroke-current" strokeWidth={2}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.6" className="fill-current stroke-none" />
    </svg>
  );
}

/**
 * Enlaces a las redes oficiales, para fondos oscuros (footer y tarjeta "Te esperamos").
 * Abren en otra pestaña; el nombre de la red queda visible para que se entienda a dónde lleva.
 */
export function SocialLinks({
  socials,
  locale,
  className = "",
}: {
  socials: readonly SocialLink[];
  locale: Locale;
  className?: string;
}) {
  return (
    <ul aria-label={LABELS[locale].list} className={`flex flex-wrap gap-2 ${className}`}>
      {socials.map(({ network, handle, url }) => (
        <li key={network}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={LABELS[locale].link(NAMES[network], handle)}
            className="group inline-flex items-center gap-2 rounded-full bg-white/10 py-2 pl-2 pr-4 font-bold ring-1 ring-white/25 transition hover:bg-white hover:text-crimson focus-visible:outline-white"
          >
            <span className="grid size-8 place-items-center rounded-full bg-white text-crimson transition-transform duration-300 group-hover:-rotate-12">
              <SocialIcon network={network} />
            </span>
            {NAMES[network]}
          </a>
        </li>
      ))}
    </ul>
  );
}
