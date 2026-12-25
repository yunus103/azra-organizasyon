"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { SanityImage } from "@/components/ui/SanityImage";
import { Button } from "@/components/ui/button";
import { RiMenu3Line, RiCloseLine, RiArrowDownSLine, RiPhoneLine } from "react-icons/ri";
import { cn } from "@/lib/utils";

import { SiteSettings, Navigation, NavItem } from "@/types";

function resolveHref(item: NavItem): string {
  return item.href || "#";
}

export function Header({ settings, navigation }: { settings: SiteSettings; navigation: Navigation }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const links: NavItem[] = navigation?.headerLinks || [];
  const isHome = pathname === "/";

  // Sadece ana sayfada, hero üzerindeyken header şeffaf — aşağı kaydırınca eski (dolu) haline döner.
  useEffect(() => {
    if (!isHome) return;

    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  // Menü açıkken arka plan kaydırmasını engelle ve ESC ile kapat
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  // Sayfa (pathname) değiştiğinde menüyü kapat
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isActive = (item: NavItem) => {
    const href = resolveHref(item);
    if (href === "/" && pathname !== "/") return false;
    return pathname.startsWith(href);
  };

  const transparent = isHome && !scrolled && !menuOpen;

  return (
    <header
      className={cn(
        "fixed top-0 z-40 w-full border-b transition-colors duration-300",
        transparent
          ? "border-transparent bg-transparent"
          : "border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
      )}
    >
      <div className="container mx-auto flex h-24 items-center justify-between px-4">
        <Link prefetch={false} href="/" className="flex items-center group h-full">
          <div
            className={cn(
              "relative flex items-center justify-start transition-all duration-200 group-hover:scale-[1.02] active:scale-95 h-full py-3 max-w-[260px] md:max-w-[480px]",
              transparent && "drop-shadow-[0_1px_6px_rgba(0,0,0,0.35)]"
            )}
          >
            {settings?.logo ? (
              <SanityImage
                image={settings.logo}
                width={800}
                height={200}
                fit="max"
                className={cn(
                  "h-full w-auto object-contain object-left transition-[filter] duration-300",
                  transparent && "brightness-0 invert"
                )}
                priority
              />
            ) : (
              <span
                className={cn(
                  "font-display text-xl font-medium tracking-tight leading-none transition-colors",
                  transparent ? "text-ivory" : "text-foreground"
                )}
              >
                {settings?.siteName}
              </span>
            )}
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {links.map((item, i) => (
            <DesktopNavItem key={i} item={item} active={isActive(item)} transparent={transparent} />
          ))}
        </nav>

        {/* Mobile Controls (Hamburger Button) */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Menüyü aç"
            className={cn(
              "flex h-11 w-11 items-center justify-center rounded-md transition-colors active:scale-95 cursor-pointer",
              transparent
                ? "text-ivory hover:bg-ivory/15"
                : "border border-border bg-card text-foreground hover:bg-muted"
            )}
          >
            <RiMenu3Line size={24} />
          </button>
        </div>
      </div>

      {/* Full-Screen Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="fixed inset-0 z-50 flex h-[100dvh] w-full flex-col justify-between bg-background text-foreground md:hidden overflow-y-auto"
          >
            {/* Top Bar inside Overlay */}
            <div className="flex h-24 shrink-0 items-center justify-between px-6 border-b border-border">
              <Link prefetch={false} href="/" onClick={() => setMenuOpen(false)} className="flex items-center h-full">
                <div className="relative flex items-center h-full py-3 max-w-[220px]">
                  {settings?.logo ? (
                    <SanityImage
                      image={settings.logo}
                      width={600}
                      height={160}
                      fit="max"
                      className="h-full w-auto object-contain object-left"
                      priority
                    />
                  ) : (
                    <span className="font-display text-xl font-medium tracking-tight text-foreground">
                      {settings?.siteName}
                    </span>
                  )}
                </div>
              </Link>

              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Menüyü kapat"
                className="flex h-11 w-11 items-center justify-center rounded-md border border-border bg-card text-foreground hover:bg-muted hover:text-primary transition-colors active:scale-95"
              >
                <RiCloseLine size={24} />
              </button>
            </div>

            {/* Vertically Centered & Horizontally Left-Aligned Navigation List */}
            <div className="flex-1 flex flex-col justify-center px-6 sm:px-10 py-8 my-auto w-full max-w-lg">
              <nav className="flex flex-col gap-4 sm:gap-6 text-left">
                {links.map((item, i) => {
                  const itemActive = isActive(item);
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.05, duration: 0.3 }}
                      className="flex flex-col"
                    >
                      <Link
                        prefetch={false}
                        href={resolveHref(item)}
                        onClick={() => setMenuOpen(false)}
                        className={cn(
                          "group flex items-center justify-between font-display text-2xl sm:text-3xl font-medium transition-colors py-1.5",
                          itemActive
                            ? "text-primary font-semibold"
                            : "text-foreground hover:text-primary"
                        )}
                      >
                        <span className="relative">
                          {item.label}
                          {itemActive && (
                            <span className="absolute -left-3.5 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-primary" />
                          )}
                        </span>
                        <span
                          className={cn(
                            "text-sm transition-all duration-200 text-primary",
                            itemActive
                              ? "opacity-100 translate-x-0"
                              : "opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
                          )}
                        >
                          →
                        </span>
                      </Link>

                      {/* Sublinks if available */}
                      {item.subLinks && item.subLinks.length > 0 && (
                        <div className="flex flex-col gap-2 pl-4 border-l-2 border-primary/20 mt-2 mb-2 ml-1">
                          {item.subLinks.map((sub, j) => (
                            <Link
                              prefetch={false}
                              key={j}
                              href={resolveHref(sub)}
                              onClick={() => setMenuOpen(false)}
                              className={cn(
                                "text-base font-medium py-1 transition-colors",
                                pathname === resolveHref(sub)
                                  ? "text-primary font-semibold"
                                  : "text-muted-foreground hover:text-primary"
                              )}
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </nav>
            </div>

            {/* Bottom Actions & Contact in Mobile Overlay */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.3 }}
              className="shrink-0 border-t border-border px-6 py-6 bg-card/60"
            >
              <div className="flex flex-col gap-4 max-w-lg">
                {settings?.contactInfo?.phone && (
                  <a
                    href={`tel:${settings.contactInfo.phone}`}
                    className="flex items-center gap-3 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-primary">
                      <RiPhoneLine size={18} />
                    </span>
                    <span>{settings.contactInfo.phone}</span>
                  </a>
                )}

                <Button
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium text-base shadow-sm"
                  render={<Link prefetch={false} href="/iletisim" onClick={() => setMenuOpen(false)} />}
                >
                  Teklif Alın
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function DesktopNavItem({
  item,
  active,
  transparent,
}: {
  item: NavItem;
  active: boolean;
  transparent: boolean;
}) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // Alt menü linklerinden biri aktifse üst menüyü de aktif boyarız
  const isSubActive = item.subLinks?.some(sub => pathname === resolveHref(sub));
  const reallyActive = active || isSubActive;

  const linkColor = reallyActive
    ? transparent
      ? "text-gold-soft font-semibold"
      : "text-primary font-semibold"
    : transparent
      ? "text-ivory/85 hover:text-ivory"
      : "text-foreground/70 hover:text-primary";

  if (!item.subLinks || item.subLinks.length === 0) {
    return (
      <Link
        prefetch={false}
        href={resolveHref(item)}
        target={item.openInNewTab ? "_blank" : undefined}
        rel={item.openInNewTab ? "noopener noreferrer" : undefined}
        className={cn("text-[15px] font-medium transition-colors", linkColor)}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div
      className="relative group"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <Link
        prefetch={false}
        href={resolveHref(item)}
        className={cn("flex items-center gap-1 text-[15px] font-medium transition-colors", linkColor)}
      >
        {item.label}
        <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <RiArrowDownSLine size={16} />
        </motion.span>
      </Link>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute left-0 top-full pt-4 min-w-[200px]"
          >
            <div className="bg-popover border overflow-hidden p-2 shadow-xl">
              {item.subLinks.map((sub, j) => {
                const subActive = pathname === resolveHref(sub);
                return (
                  <Link
                    prefetch={false}
                    key={j}
                    href={resolveHref(sub)}
                    target={sub.openInNewTab ? "_blank" : undefined}
                    rel={sub.openInNewTab ? "noopener noreferrer" : undefined}
                    className={cn(
                      "flex items-center px-4 py-2.5 text-[15px] font-medium transition-colors hover:bg-muted",
                      subActive ? "text-primary bg-primary/5" : "text-foreground/70"
                    )}
                  >
                    {sub.label}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
