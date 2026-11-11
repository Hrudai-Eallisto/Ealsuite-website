"use client";

// Header navigation: same markup and behaviour as WordPress's Navigation block
// (mobile overlay menu + hover/click/keyboard submenus), without its runtime.
// Links are plain <a> (full page loads, as on the WordPress site): see CalEmbed.tsx.
import { createContext, useCallback, useContext, useEffect, useRef, useState, type KeyboardEvent, type FocusEvent, type PointerEvent } from "react";
import { isGroup, mainMenu, type MenuItem, type MenuGroup } from "@/data/menu";

const FOCUSABLE = [
  "a[href]",
  'input:not([disabled]):not([type="hidden"]):not([aria-hidden])',
  "select:not([disabled]):not([aria-hidden])",
  "textarea:not([disabled]):not([aria-hidden])",
  "button:not([disabled]):not([aria-hidden])",
  "[contenteditable]",
  '[tabindex]:not([tabindex^="-"])',
].join(",");

function focusables(root: HTMLElement): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) =>
    typeof el.checkVisibility === "function" ? el.checkVisibility({ checkOpacity: false, checkVisibilityCSS: true }) : el.offsetParent !== null,
  );
}

const OverlayOpen = createContext(false);

type Opened = { click: boolean; hover: boolean; focus: boolean };
const CLOSED: Opened = { click: false, hover: false, focus: false };

function Submenu({ item, nested }: { item: MenuGroup; nested: boolean }) {
  const overlayOpen = useContext(OverlayOpen);
  const [opened, setOpened] = useState<Opened>(CLOSED);
  const li = useRef<HTMLLIElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const isOpen = opened.click || opened.hover || opened.focus;

  const openedRef = useRef(opened);
  openedRef.current = opened;

  const close = useCallback((...on: (keyof Opened)[]) => {
    const next = { ...openedRef.current };
    on.forEach((k) => (next[k] = false));
    openedRef.current = next;
    setOpened(next);
    if (!(next.click || next.hover || next.focus)) {
      if (li.current?.contains(document.activeElement)) previousFocus.current?.focus();
      previousFocus.current = null;
    }
  }, []);

  const onPointerEnter = (e: PointerEvent) => {
    if (e.pointerType !== "touch") setOpened((p) => ({ ...p, hover: true }));
  };
  const onPointerLeave = (e: PointerEvent) => {
    if (e.pointerType !== "touch") close("hover");
  };
  const onToggle = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    const btn = e.currentTarget;
    if (document.activeElement !== btn) btn.focus();
    if (opened.click || opened.focus) close("click", "focus", "hover");
    else {
      previousFocus.current = btn;
      setOpened((p) => ({ ...p, click: true }));
    }
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (opened.click && e.key === "Escape") {
      e.stopPropagation();
      close("click", "focus");
    }
  };
  const onBlur = (e: FocusEvent<HTMLLIElement>) => {
    const related = e.relatedTarget as Node | null;
    if (related === null || (isOpen && !li.current?.contains(related) && e.target !== document.activeElement)) close("click", "focus");
  };

  const classes = ["wp-block-navigation-item", "has-child", "open-on-hover-click", item.className, "wp-block-navigation-submenu"].filter(Boolean).join(" ");
  return (
    <li ref={li} tabIndex={-1} className={classes} onPointerEnter={onPointerEnter} onPointerLeave={onPointerLeave} onKeyDown={onKeyDown} onBlur={onBlur}>
      {nested ? (
        // Group heading inside the mega menu ("By Size", "By Industry"): a label, not a link.
        <a className="wp-block-navigation-item__content">
          <span className="wp-block-navigation-item__label">{item.label}</span>
        </a>
      ) : (
        // Top-level item ("Solutions"): clicking it opens/closes its menu instead of going to "#".
        <a className="wp-block-navigation-item__content" href="#" role="button" aria-haspopup="true" aria-expanded={overlayOpen || isOpen} onClick={onToggle}>
          <span className="wp-block-navigation-item__label">{item.label}</span>
        </a>
      )}
      <button
        aria-label={`${item.label} submenu`}
        className="wp-block-navigation__submenu-icon wp-block-navigation-submenu__toggle"
        aria-expanded={overlayOpen || isOpen}
        onClick={onToggle}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" focusable="false">
          <path d="M1.50002 4L6.00002 8L10.5 4" strokeWidth="1.5"></path>
        </svg>
      </button>
      <ul className={["wp-block-navigation__submenu-container", item.className, "wp-block-navigation-submenu"].filter(Boolean).join(" ")}>
        <Items items={item.children} nested />
      </ul>
    </li>
  );
}

function Items({ items, nested = false }: { items: MenuItem[]; nested?: boolean }) {
  return items.map((item) =>
    isGroup(item) ? (
      <Submenu key={item.label} item={item} nested={nested} />
    ) : (
      <li key={item.href} className="wp-block-navigation-item wp-block-navigation-link">
        <a className="wp-block-navigation-item__content" href={item.href}>
          <span className="wp-block-navigation-item__label">{item.label}</span>
        </a>
      </li>
    ),
  );
}

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const openButton = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => {
    setOpen(false);
    if (container.current?.contains(document.activeElement)) openButton.current?.focus();
  }, []);

  // Lock page scroll while the overlay is open (WordPress puts this class on <html>).
  useEffect(() => {
    document.documentElement.classList.toggle("has-modal-open", open);
    if (open && content.current) focusables(content.current)[0]?.focus();
    return () => document.documentElement.classList.remove("has-modal-open");
  }, [open]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (!open) return;
    if (e.key === "Escape") {
      e.stopPropagation();
      closeMenu();
      return;
    }
    if (e.key === "Tab" && container.current) {
      const els = focusables(container.current);
      const first = els[0], last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    }
  };
  const onBlur = (e: FocusEvent<HTMLDivElement>) => {
    if (open && e.relatedTarget === null) closeMenu();
  };

  return (
    <nav className="is-responsive items-justified-right wp-block-navigation is-content-justification-right is-layout-flex wp-container-core-navigation-is-layout-9eeb6613 wp-block-navigation-is-layout-flex">
      <button ref={openButton} aria-haspopup="dialog" aria-label="Open menu" className="wp-block-navigation__responsive-container-open" onClick={() => setOpen(true)} onKeyDown={onKeyDown}>
        <svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M4 7.5h16v1.5H4z"></path>
          <path d="M4 15h16v1.5H4z"></path>
        </svg>
      </button>
      <div
        ref={container}
        className={"wp-block-navigation__responsive-container" + (open ? " has-modal-open is-menu-open" : "")}
        id="modal-1"
        tabIndex={-1}
        onKeyDown={onKeyDown}
        onBlur={onBlur}
      >
        <div className="wp-block-navigation__responsive-close" tabIndex={-1}>
          <div className="wp-block-navigation__responsive-dialog" aria-modal={open ? "true" : undefined} aria-label={open ? "Menu" : undefined} role={open ? "dialog" : undefined}>
            <button aria-label="Close menu" className="wp-block-navigation__responsive-container-close" onClick={closeMenu}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
                <path d="m13.06 12 6.47-6.47-1.06-1.06L12 10.94 5.53 4.47 4.47 5.53 10.94 12l-6.47 6.47 1.06 1.06L12 13.06l6.47 6.47 1.06-1.06L13.06 12Z"></path>
              </svg>
            </button>
            <div ref={content} className="wp-block-navigation__responsive-container-content" id="modal-1-content">
              <ul className="wp-block-navigation__container is-responsive items-justified-right wp-block-navigation">
                <OverlayOpen.Provider value={open}>
                  <Items items={mainMenu} />
                </OverlayOpen.Provider>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
