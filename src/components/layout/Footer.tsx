import Link from "next/link";
import {
  FaInstagram,
  FaFacebook,
  FaLinkedin,
  FaYoutube,
  FaTiktok,
  FaPinterest,
  FaWhatsapp,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { RiMailLine, RiPhoneLine, RiMapPinLine } from "react-icons/ri";

import { SiteSettings, Navigation } from "@/types";

type NavItem = {
  label: string;
  href: string;
  openInNewTab?: boolean;
};

type SocialLink = {
  platform: string;
  url: string;
};

const socialIconMap: Record<string, React.ElementType> = {
  instagram: FaInstagram,
  facebook: FaFacebook,
  twitter: FaXTwitter,
  linkedin: FaLinkedin,
  youtube: FaYoutube,
  tiktok: FaTiktok,
  pinterest: FaPinterest,
  whatsapp: FaWhatsapp,
};

function resolveHref(item: NavItem): string {
  return item.href || "#";
}

export function Footer({ settings, navigation }: { settings: SiteSettings; navigation: Navigation }) {
  const footerLinks: NavItem[] = navigation?.footerLinks || [];
  const socialLinks: SocialLink[] = (settings?.socialLinks || []).filter((s: SocialLink) => s.url);
  const contact = settings?.contactInfo;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-line-on-ink bg-ink text-ivory/75">
      <div className="container mx-auto px-4 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">

          {/* Marka & İletişim */}
          <div className="space-y-4">
            <h3 className="font-display text-xl text-ivory">{settings?.siteName}</h3>
            {settings?.siteTagline && (
              <p className="text-sm text-ivory/70">{settings.siteTagline}</p>
            )}
            <div className="space-y-2">
              {contact?.phone && (
                <a
                  href={`tel:${contact.phone}`}
                  className="flex items-center gap-2 text-sm text-ivory/70 hover:text-gold-soft transition-colors"
                >
                  <RiPhoneLine className="shrink-0" />
                  {contact.phone}
                </a>
              )}
              {contact?.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-2 text-sm text-ivory/70 hover:text-gold-soft transition-colors"
                >
                  <RiMailLine className="shrink-0" />
                  {contact.email}
                </a>
              )}
              {contact?.address && (
                <p className="flex items-start gap-2 text-sm text-ivory/70">
                  <RiMapPinLine className="shrink-0 mt-0.5" />
                  {contact.address}
                </p>
              )}
            </div>
          </div>

          {/* Footer Linkleri */}
          {footerLinks.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gold-soft">Hızlı Linkler</h3>
              <nav className="space-y-2">
                {footerLinks.map((item, i) => (
                  <Link
                    prefetch={false}
                    key={i}
                    href={resolveHref(item)}
                    target={item.openInNewTab ? "_blank" : undefined}
                    rel={item.openInNewTab ? "noopener noreferrer" : undefined}
                    className="block text-sm text-ivory/70 hover:text-gold-soft transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
          )}

          {/* Sosyal Medya */}
          {socialLinks.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gold-soft">Sosyal Medya</h3>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social, i) => {
                  const Icon = socialIconMap[social.platform];
                  if (!Icon) return null;
                  return (
                    <a
                      key={i}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.platform}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-line-on-ink text-ivory/70 hover:text-gold-soft hover:border-gold-soft transition-colors"
                    >
                      <Icon size={16} />
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Alt Bar */}
        <div className="mt-12 border-t border-line-on-ink pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ivory/50 w-full text-center sm:text-left">
            © {currentYear} {settings?.siteName}. Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
}
