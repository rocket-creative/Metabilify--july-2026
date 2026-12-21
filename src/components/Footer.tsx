import Link from "next/link";
import { footerGroups, siteConfig } from "@/lib/site";
import { Logo } from "./Logo";

const socialLinkClass =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-stone text-ink hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-stone bg-neutral">
      <div className="px-5 py-14 md:px-10 lg:px-14">
        {/* Logo on its own row. Link groups are one column on a phone, two
            on tablet, and four on desktop. */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="md:col-span-2 lg:col-span-4">
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              An LC/MS platform built on the first principles of physics. See
              more in your LC/MS data.
            </p>
            <nav aria-label="Metablify social media" className="mt-4 flex flex-wrap gap-2">
              <a
                href="https://www.linkedin.com/company/metablify/"
                aria-label="Metablify on LinkedIn"
                className={socialLinkClass}
              >
                <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" className="size-5 fill-current">
                  <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.26 2.37 4.26 5.45v6.29ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14Zm1.78 13.02H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0Z" />
                </svg>
              </a>
              <a
                href="https://x.com/metablify"
                aria-label="Metablify on X"
                className={socialLinkClass}
              >
                <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" className="size-5 fill-current">
                  <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.59-6.64 7.59H.47l8.6-9.84L0 1.15h7.59l5.24 6.93 6.07-6.93ZM17.61 20.65h2.04L6.48 3.24H4.29l13.32 17.41Z" />
                </svg>
              </a>
            </nav>
          </div>

          {footerGroups.map((group) => (
            <div key={group.title}>
              <p className="eyebrow mb-4">{group.title}</p>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-stone pt-6 text-sm text-faint md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>Developed at the {siteConfig.origin}.</p>
        </div>
      </div>
    </footer>
  );
}
