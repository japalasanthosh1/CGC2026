"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const TOP_LINKS = [
  { href: "/about", label: "About" },
  { href: "/community", label: "Community" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<"conferences" | "initiatives" | null>(null);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);
  const conferencesToggle = useRef<HTMLButtonElement>(null);
  const initiativesToggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (mobileOpen) mobileToggle.current?.focus();
        if (openDropdown === "conferences") conferencesToggle.current?.focus();
        if (openDropdown === "initiatives") initiativesToggle.current?.focus();
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen, openDropdown]);

  const activePillTarget = hoveredHref ?? pathname;

  return (
    <header
      className="cg-island-header"
      data-tone="light"
      data-scrolled={scrolled ? "true" : "false"}
      ref={headerRef}
    >
      <div className="cg-island-shell">
        <div className="cg-island-pill">
          <Link href="/" className="cg-island-brand" aria-label="Common Ground home">
            <img
              src="/assets/common-ground-logo.png"
              alt=""
              className="cg-island-logo"
              width={36}
              height={25}
            />
            <span className="cg-island-wordmark">Common Ground</span>
          </Link>

          <nav
            className="cg-island-nav"
            aria-label="Primary"
            onMouseLeave={() => setHoveredHref(null)}
          >
            <Link
              href="/about"
              className="cg-island-link"
              aria-current={pathname === "/about" ? "page" : undefined}
              onMouseEnter={() => setHoveredHref("/about")}
            >
              {activePillTarget === "/about" && (
                <motion.span layoutId="island-nav-pill" className="cg-island-active-bg" transition={{ type: "spring", stiffness: 420, damping: 32 }} />
              )}
              <span>About</span>
            </Link>

            <div className="nav-dropdown" onMouseEnter={() => setHoveredHref("conferences")}>
              <button
                ref={conferencesToggle}
                type="button"
                className="cg-island-link cg-island-drop-btn"
                aria-expanded={openDropdown === "conferences"}
                onClick={() => setOpenDropdown((p) => (p === "conferences" ? null : "conferences"))}
              >
                {(activePillTarget === "conferences" || pathname.startsWith("/conferences")) &&
                  hoveredHref !== "/about" &&
                  hoveredHref !== "initiatives" &&
                  hoveredHref !== "/community" &&
                  hoveredHref !== "/gallery" &&
                  hoveredHref !== "/contact" && (
                    <motion.span layoutId="island-nav-pill" className="cg-island-active-bg" transition={{ type: "spring", stiffness: 420, damping: 32 }} />
                  )}
                <span>Conferences</span>
                <ChevronDown
                  size={14}
                  aria-hidden="true"
                  style={{
                    transform: openDropdown === "conferences" ? "rotate(180deg)" : "none",
                    transition: "transform 180ms ease",
                  }}
                />
              </button>
              <AnimatePresence>
                {openDropdown === "conferences" && (
                  <motion.div
                    className="cg-island-popover"
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link href="/conferences">
                      <strong>All Conferences</strong>
                      <small>Completed &amp; upcoming editions</small>
                    </Link>
                    <Link href="/conferences/hyderabad-2026">
                      <strong>Hyderabad 2026</strong>
                      <small>25 July 2026 · Microsoft IDC, Hyderabad</small>
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="nav-dropdown" onMouseEnter={() => setHoveredHref("initiatives")}>
              <button
                ref={initiativesToggle}
                type="button"
                className="cg-island-link cg-island-drop-btn"
                aria-expanded={openDropdown === "initiatives"}
                onClick={() => setOpenDropdown((p) => (p === "initiatives" ? null : "initiatives"))}
              >
                {(activePillTarget === "initiatives" || pathname.startsWith("/initiatives")) &&
                  hoveredHref !== "/about" &&
                  hoveredHref !== "conferences" &&
                  hoveredHref !== "/community" &&
                  hoveredHref !== "/gallery" &&
                  hoveredHref !== "/contact" && (
                    <motion.span layoutId="island-nav-pill" className="cg-island-active-bg" transition={{ type: "spring", stiffness: 420, damping: 32 }} />
                  )}
                <span>Initiatives</span>
                <ChevronDown
                  size={14}
                  aria-hidden="true"
                  style={{
                    transform: openDropdown === "initiatives" ? "rotate(180deg)" : "none",
                    transition: "transform 180ms ease",
                  }}
                />
              </button>
              <AnimatePresence>
                {openDropdown === "initiatives" && (
                  <motion.div
                    className="cg-island-popover"
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link href="/initiatives/vision-2027">
                      <strong>Vision 2027</strong>
                      <small>Upcoming Hyderabad flagship conference</small>
                    </Link>
                    <Link href="/initiatives/first-wave-2027">
                      <strong>First Wave 2027</strong>
                      <small>Student AI product engineering initiative</small>
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {TOP_LINKS.slice(1).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="cg-island-link"
                aria-current={pathname === item.href ? "page" : undefined}
                onMouseEnter={() => setHoveredHref(item.href)}
              >
                {activePillTarget === item.href && (
                  <motion.span layoutId="island-nav-pill" className="cg-island-active-bg" transition={{ type: "spring", stiffness: 420, damping: 32 }} />
                )}
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="cg-island-actions">
            <Link
              href="/partnerships"
              className="cg-island-cta"
              aria-current={pathname === "/partnerships" ? "page" : undefined}
            >
              <span>Partner With Us</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>

            <button
              ref={mobileToggle}
              type="button"
              className="cg-island-menu-btn"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls={mobileOpen ? "mobile-navigation" : undefined}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
              <span>{mobileOpen ? "Close" : "Menu"}</span>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              id="mobile-navigation"
              className="cg-island-mobile-drawer"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => {
                if (event.target instanceof Element && event.target.closest("a")) setMobileOpen(false);
              }}
            >
              <div className="cg-mobile-col">
                <span className="mono-tag">Common Ground</span>
                <Link href="/about">About us</Link>
                <Link href="/community">Community</Link>
                <Link href="/partnerships">Partner With Us</Link>
                <Link href="/contact">Contact</Link>
              </div>
              <div className="cg-mobile-col">
                <span className="mono-tag">Programmes &amp; Archive</span>
                <Link href="/conferences">Conferences</Link>
                <Link href="/conferences/hyderabad-2026">Hyderabad 2026</Link>
                <Link href="/initiatives/vision-2027">Vision 2027</Link>
                <Link href="/initiatives/first-wave-2027">First Wave 2027</Link>
                <Link href="/gallery">Gallery</Link>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
