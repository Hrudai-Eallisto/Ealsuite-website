"use client";

// Floating navigation for the redesigned pages.
// Links are plain <a> (full page loads) on purpose: the cal.com booking embed breaks
// when it is re-initialised by client-side navigation.
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { Link } from "@/data/site";
import type { UI } from "@/i18n/ui";
import { localePath, stripLocale, type Locale } from "@/i18n/locales";
import BrandLockup from "@/components/brand/BrandLockup";
import s from "./Header.module.css";

type MenuId = "products" | "solutions" | "resources" | "company";
export type Panels = Record<MenuId, { title: string; links: Link[] }[]>;

function MenuLink({ l }: { l: Link }) {
  return (
    <a className={s.menuLink} href={l.href} {...(l.external ? { target: "_blank", rel: "noopener" } : {})}>
      <span className={s.menuLabel}>{l.label}{l.external && <span aria-hidden="true"> ↗</span>}</span>
      {l.note && <span className={s.menuNote}>{l.note}</span>}
    </a>
  );
}

/** English / Arabic switch: links to the same page in the other language. */
function LanguageSwitch({ locale, label }: { locale: Locale; label: string }) {
  const path = usePathname() || "/";
  const base = stripLocale(path);
  const href = (l: Locale) => localePath(l, base.endsWith("/") ? base : `${base}/`);
  return (
    <span className={s.lang} role="group" aria-label={label}>
      {locale === "en"
        ? <span className={s.langOn} aria-current="true">EN</span>
        : <a className={s.langOff} href={href("en")} hrefLang="en" lang="en">EN</a>}
      {locale === "ar"
        ? <span className={s.langOn} aria-current="true" lang="ar">عربي</span>
        : <a className={s.langOff} href={href("ar")} hrefLang="ar" lang="ar">عربي</a>}
    </span>
  );
}

export default function Header({ locale, panels, t }: { locale: Locale; panels: Panels; t: UI["nav"] }) {
  const home = localePath(locale, "/");
  const contact = localePath(locale, "/contact/");
  const [open, setOpen] = useState<MenuId | null>(null);
  const [sheet, setSheet] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const openTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const openRef = useRef<MenuId | null>(null);
  const pointerType = useRef("keyboard");
  useEffect(() => { openRef.current = open; }, [open]);
  const sheetRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const sheetOpen = useRef(false);
  useEffect(() => { sheetOpen.current = sheet; }, [sheet]);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    // Escape closes the open menu or the mobile sheet and puts keyboard focus back on the button that opened it,
    // instead of dropping it on <body> when the focused link disappears.
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const id = openRef.current;
      if (id) {
        const button = navRef.current?.querySelector<HTMLButtonElement>(`[aria-controls="menu-${id}"]`);
        if (button && button.parentElement?.contains(document.activeElement)) button.focus();
        setOpen(null);
      }
      if (sheetOpen.current) { setSheet(false); burgerRef.current?.focus(); }
    };
    const onClick = (e: MouseEvent) => { if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("keydown", onKey); document.removeEventListener("click", onClick); };
  }, []);
  // While the full-screen mobile sheet is open, the page behind it is inert (no focus, no screen-reader access)
  // and focus moves to the first item in the sheet.
  useEffect(() => {
    document.body.style.overflow = sheet ? "hidden" : "";
    document.querySelectorAll(".site > main, .site > footer, .skip-link").forEach((el) => el.toggleAttribute("inert", sheet));
    if (sheet) sheetRef.current?.querySelector<HTMLElement>("summary, a")?.focus();
  }, [sheet]);

  // Hover intent, so quick or diagonal cursor movement doesn't make menus flicker:
  // - a short wait before opening, so sweeping across the bar doesn't open anything;
  // - a longer wait before switching to another menu, so crossing a neighbouring trigger on the way
  //   down to an open panel doesn't swap it (leaving that trigger cancels the switch);
  // - a generous wait before closing, for cursors that slip briefly outside the menu.
  const enter = (id: MenuId) => {
    clearTimeout(closeTimer.current);
    clearTimeout(openTimer.current);
    const current = openRef.current;
    if (current === id) return;
    openTimer.current = setTimeout(() => setOpen(id), current === null ? 70 : 160);
  };
  const leave = () => {
    clearTimeout(openTimer.current);
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(null), 280);
  };
  // A mouse click always leaves the menu open (hover may already have opened it);
  // touch and keyboard toggle it.
  const press = (id: MenuId) => {
    clearTimeout(openTimer.current);
    clearTimeout(closeTimer.current);
    if (pointerType.current === "mouse") setOpen(id);
    else setOpen(openRef.current === id ? null : id);
    pointerType.current = "keyboard";
  };

  const trigger = (id: MenuId, label: string) => (
    <li
      onPointerEnter={(e) => e.pointerType === "mouse" && enter(id)}
      onPointerLeave={(e) => e.pointerType === "mouse" && leave()}
      // Close when keyboard focus moves to something outside this menu, so an open panel never covers the focused element.
      onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node) && openRef.current === id) setOpen(null); }}
    >
      <button type="button" className={`${s.navItem} ${open === id ? s.navOpen : ""}`} aria-expanded={open === id} aria-controls={`menu-${id}`} onPointerDown={(e) => { pointerType.current = e.pointerType; }} onClick={() => press(id)}>
        {label}
        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 3.5L5 6.5L8 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
      </button>
      <div id={`menu-${id}`} className={`${s.panel} ${open === id ? s.panelOpen : ""} ${id === "solutions" || id === "products" ? s.panelWide : ""}`}>
        {panels[id].map((g) => (
          <div key={g.title} className={s.group}>
            {panels[id].length > 1 && <span className={s.groupTitle}>{g.title}</span>}
            <div className={g.links.length > 4 ? s.grid2 : s.grid1}>{g.links.map((l) => <MenuLink key={l.label + l.href} l={l} />)}</div>
          </div>
        ))}
      </div>
    </li>
  );

  return (
    <header className={`${s.header} ${scrolled ? s.scrolled : ""}`}>
      <nav ref={navRef} className={s.bar} aria-label={t.main}>
        <a className={s.logo} href={home} aria-label={t.home} data-brand-logo>
          <BrandLockup m="24px" />
        </a>
        <ul className={s.links}>
          {trigger("products", t.products)}
          {trigger("solutions", t.solutions)}
          {trigger("resources", t.resources)}
          {trigger("company", t.company)}
          <li><a className={s.navItem} href={localePath(locale, "/why-ealsuite/")}>{t.why}</a></li>
        </ul>
        <div className={s.actions}>
          <LanguageSwitch locale={locale} label={t.language} />
          <a className={s.cta} href={contact}>{t.bookDemo}</a>
          <button ref={burgerRef} type="button" className={s.burger} aria-label={sheet ? t.closeMenu : t.openMenu} aria-expanded={sheet} onClick={() => setSheet(!sheet)}>
            <span /><span />
          </button>
        </div>
      </nav>
      {/* Brand line in the four logo colours. */}
      <span className={s.brandRule} aria-hidden="true" />

      <div ref={sheetRef} className={`${s.sheet} ${sheet ? s.sheetOpen : ""}`} aria-hidden={!sheet}>
        <div className={s.sheetInner}>
          {(Object.keys(panels) as MenuId[]).flatMap((id) => panels[id]).map((g) => (
            <details key={g.title} className={s.sheetGroup}>
              <summary>{g.title}</summary>
              <div>{g.links.map((l) => <MenuLink key={l.label + l.href} l={l} />)}</div>
            </details>
          ))}
          <a className={s.sheetTop} href={localePath(locale, "/why-ealsuite/")}>{t.why}</a>
          <div className={s.sheetFoot}>
            <LanguageSwitch locale={locale} label={t.language} />
            <a className={s.cta} href={contact}>{t.bookDemo}</a>
          </div>
        </div>
      </div>
    </header>
  );
}
