import { defineField, defineType } from "sanity";

export const projectsPageType = defineType({
  name: "projectsPage",
  title: "Galeri Sayfası",
  type: "document",
  groups: [
    { name: "hero", title: "Page Hero Bölümü" },
    { name: "content", title: "Sayfa İçeriği" },
    { name: "seo", title: "SEO Ayarları" },
  ],
  fields: [
    // Page Hero Group
    defineField({
      name: "heroTitle",
      title: "Hero Başlık",
      type: "string",
      group: "hero",
      initialValue: "Fotoğraf Galerisi",
      description: "Sayfa üst kısmında duracak ana başlık. Boş bırakılırsa Sayfa Başlığı kullanılır.",
    }),
    defineField({
      name: "heroSubtitle",
      title: "Hero Alt Başlık / Kısa Açıklama",
      type: "text",
      rows: 2,
      group: "hero",
      initialValue: "Gerçekleştirdiğimiz organizasyonlardan kareler.",
      description: "Sayfa üst kısmında duracak kısa açıklama yazısı.",
    }),
    defineField({
      name: "heroImage",
      title: "Hero Arka Plan Görseli",
      type: "image",
      group: "hero",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt Metni", type: "string" })],
      description: "Hero arka plan resmi. Yüklenmezse şık bir degrade renk arka planı kullanılır."
    }),
    // Content Group
    defineField({
      name: "pageTitle",
      title: "Sayfa Başlığı",
      type: "string",
      group: "content",
      initialValue: "Fotoğraf Galerisi",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "pageSubtitle",
      title: "Alt Başlık / Kısa Yazı",
      type: "text",
      rows: 3,
      group: "content",
      initialValue: "Gerçekleştirdiğimiz organizasyonlardan kareler.",
    }),
    defineField({
      name: "ctaLabel",
      title: "CTA Buton Metni",
      type: "string",
      group: "content",
      initialValue: "İletişime Geçin",
      description: "Boş bırakılırsa CTA butonu gizlenir",
    }),
    defineField({ name: "ctaLink", title: "CTA Buton Linki", type: "string", group: "content", initialValue: "/iletisim" }),
    // SEO Group
    defineField({ name: "seo", title: "SEO", type: "seo", group: "seo" }),
  ],
});
