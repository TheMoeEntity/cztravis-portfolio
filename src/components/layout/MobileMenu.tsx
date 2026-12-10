"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent } from "react";

import { Container } from "@/components/layout/Container";
import { CloseIcon, MenuIcon } from "@/components/layout/SiteIcons";
import { WORDMARK } from "@/constants/brand";
import { MENU_LABELS } from "@/constants/copy";
import { INLINE_NAV_MEDIA_QUERY, ROUTES } from "@/constants/routes";
import { SITE_NAME } from "@/constants/site";
import type { MobileMenuProps } from "@/types/ui";

const MENU_ID = "site-menu";

const ICON_BUTTON_CLASS =
  "-my-1.5 -mr-2 flex size-10 items-center justify-center rounded-full transition-colors hover:bg-ink/10";

/**
 * The small-phone nav: a hamburger button that opens the links full screen.
 * Hidden from 393px up (the `nav` breakpoint), where the header shows them
 * inline; below that the five links don't fit (at 320px they ran 28px off
 * screen).
 *
 * Built on a native modal <dialog> rather than a styled div, because the
 * browser then does the hard accessibility work itself: the page behind
 * becomes inert (Tab can't wander into it, screen readers can't read it),
 * Escape closes it, and focus returns to the "Menu" button afterwards.
 *
 * Its background is set in globals.css, not here, so film pages can give it
 * their darker surface colour like the rest of the page.
 *
 * The panel repeats the header row (wordmark left, button right) in the
 * same place, so opening it looks like the hamburger turning into a cross.
 * Icon-only buttons, so each has an aria-label; they're 40px tap targets
 * with negative margins, so the icon lines up with the gutter and the
 * header stays 84px tall.
 */
export function MobileMenu({ email, socials, children }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const open = () => {
    dialogRef.current?.showModal();
    setIsOpen(true);
  };
  const close = () => dialogRef.current?.close();

  // Rotating a phone past 393px hides this component with CSS. An open
  // modal would then be invisible but still make the page inert, so close it.
  useEffect(() => {
    const query = window.matchMedia(INLINE_NAV_MEDIA_QUERY);
    const onChange = () => {
      if (query.matches) dialogRef.current?.close();
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  // Any link inside closes the menu: following it, or tapping the page
  // you're already on (which navigates nowhere, so nothing else would).
  const closeOnLink = (event: MouseEvent<HTMLDialogElement>) => {
    if ((event.target as HTMLElement).closest("a")) close();
  };

  return (
    <div className="nav:hidden">
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={MENU_ID}
        aria-label={MENU_LABELS.open}
        className={ICON_BUTTON_CLASS}
      >
        <MenuIcon />
      </button>

      <dialog
        id={MENU_ID}
        ref={dialogRef}
        aria-label={MENU_LABELS.dialog}
        onClick={closeOnLink}
        onClose={() => setIsOpen(false)}
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain p-0 text-ink opacity-0 transition-[opacity,display,overlay] transition-discrete duration-200 backdrop:bg-transparent open:opacity-100 motion-reduce:transition-none starting:open:opacity-0"
      >
        <div className="flex min-h-full flex-col">
          <Container className="flex items-center justify-between gap-6 py-7">
            <Link
              href={ROUTES.home}
              aria-label={`${SITE_NAME}, home`}
              className="font-display text-display-28"
            >
              {WORDMARK}
            </Link>
            <button
              type="button"
              onClick={close}
              autoFocus
              aria-label={MENU_LABELS.close}
              className={ICON_BUTTON_CLASS}
            >
              <CloseIcon />
            </button>
          </Container>

          <Container className="flex flex-1 flex-col justify-between gap-16 pt-10 pb-10">
            <nav aria-label="Main">{children}</nav>

            <div className="flex flex-col gap-6 text-ui">
              <a href={`mailto:${email}`} className="break-all underline-offset-4 hover:underline">
                {email}
              </a>
              {socials.length > 0 && (
                <ul className="flex flex-wrap gap-x-8 gap-y-3 text-ink-muted">
                  {socials.map(({ label, url }) => (
                    <li key={url}>
                      <a href={url} className="underline-offset-4 hover:text-ink hover:underline">
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Container>
        </div>
      </dialog>
    </div>
  );
}
