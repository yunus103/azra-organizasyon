"use client";

import { MotionConfig } from "framer-motion";

/**
 * `reducedMotion="user"`: işletim sistemi `prefers-reduced-motion` tercihini
 * açan ziyaretçiler için tüm framer-motion animasyonlarını (FadeIn, AnimateGroup,
 * Header dropdown, WhatsApp butonu vb.) otomatik olarak devre dışı bırakır.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
