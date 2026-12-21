import type { SocialLink, SocialNetwork } from "@/core/domain/restaurant/restaurant";
import type { Locale } from "@/core/domain/shared/locale";
import { siteContent } from "@/presentation/components/site-content";

const NAMES: Record<SocialNetwork, string> = { facebook: "Facebook", instagram: "Instagram", tiktok: "TikTok" };

/** Pastilla para fondos oscuros: ícono en un círculo blanco y texto visible al lado. */
const PILL =
  "group inline-flex items-center gap-2 rounded-full bg-white/10 py-2 pl-2 pr-4 font-bold ring-1 ring-white/25 transition hover:bg-white hover:text-crimson focus-visible:outline-white";
const BADGE =
  "grid size-8 shrink-0 place-items-center rounded-full bg-white text-crimson transition-transform duration-300 group-hover:-rotate-12";

/** Glifos simples de cada red: heredan el color del texto (`currentColor`). */
function SocialIcon({ network }: { network: SocialNetwork }) {
  if (network === "facebook") {
    return (
      <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-current">
        <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.5V21h3Z" />
      </svg>
    );
  }
  if (network === "tiktok") {
    // Nota musical de TikTok (Simple Icons, CC0), con margen para igualar el peso de los otros glifos.
    return (
      <svg aria-hidden viewBox="-4 -4 32 32" className="size-5 fill-current">
        <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07Z" />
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
 * Enlaces a las redes oficiales, para fondos oscuros (footer, menú móvil y tarjeta "Te esperamos").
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
  const { social } = siteContent[locale];
  return (
    <ul aria-label={social.list} className={`flex flex-wrap gap-2 ${className}`}>
      {socials.map(({ network, handle, url }) => (
        <li key={network}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.link(NAMES[network], handle)}
            className={PILL}
          >
            <span className={BADGE}>
              <SocialIcon network={network} />
            </span>
            {NAMES[network]}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Correo oficial como enlace `mailto:`, con el mismo estilo que las redes (fondos oscuros). */
export function EmailLink({ email, locale, className = "" }: { email: string; locale: Locale; className?: string }) {
  return (
    <a href={`mailto:${email}`} aria-label={siteContent[locale].social.email(email)} className={`${PILL} max-w-full text-sm ${className}`}>
      <span className={BADGE}>
        <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-none stroke-current" strokeWidth={2} strokeLinejoin="round">
          <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
          <path d="m3.5 7 8.5 6 8.5-6" strokeLinecap="round" />
        </svg>
      </span>
      <span className="min-w-0 truncate">{email}</span>
    </a>
  );
}
