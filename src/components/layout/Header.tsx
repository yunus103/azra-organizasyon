"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { SanityImage } from "@/components/ui/SanityImage";
import { Button } from "@/components/ui/button";
import { RiMenu3Line, RiCloseLine, RiArrowDownSLine } from "react-icons/ri";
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

  // Sayfa değiştiğinde menüyü kapat
  useEffect(() => {
    if (menuOpen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMenuOpen(false);
    }
  }, [pathname, menuOpen, setMenuOpen]);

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
        <Link href="/" className="flex items-center group h-full">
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
                  // Şeffaf header'da (hero üzerinde) logo, fotoğraf üzerinde okunabilir olsun diye
                  // CSS filtresiyle beyaza dönüştürülür; kaydırınca kendi gerçek renklerine döner.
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

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menüyü aç/kapat"
            className={transparent ? "text-ivory hover:bg-ivory/10" : undefined}
          >
            {menuOpen ? <RiCloseLine size={20} /> : <RiMenu3Line size={20} />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-border bg-background md:hidden overflow-hidden"
          >
            <nav className="container mx-auto flex flex-col gap-2 px-4 py-6">
              {links.map((item, i) => (
                <div key={i} className="flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <Link
                      href={resolveHref(item)}
                      className={cn(
                        "text-base font-medium py-2 transition-colors hover:text-primary",
                        isActive(item) ? "text-primary" : "text-foreground"
                      )}
                    >
                      {item.label}
                    </Link>
                  </div>
                  {item.subLinks && (
                    <div className="flex flex-col gap-1 pl-4 border-l ml-1 mt-1">
                      {item.subLinks.map((sub, j) => (
                        <Link
                          key={j}
                          href={resolveHref(sub)}
                          className={cn(
                            "text-sm font-medium py-2 transition-colors hover:text-primary",
                            isActive(sub) ? "text-primary" : "text-muted-foreground"
                          )}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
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
