import { defineField, defineType } from "sanity";

export const aboutPageType = defineType({
  name: "aboutPage",
  title: "Hakkımızda",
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
      initialValue: "Hakkımızda",
      description: "Sayfa üst kısmında duracak ana başlık. Boş bırakılırsa Sayfa Başlığı kullanılır.",
    }),
    defineField({
      name: "heroSubtitle",
      title: "Hero Alt Başlık / Kısa Açıklama",
      type: "text",
      rows: 2,
      group: "hero",
      initialValue: "Boğaziçi'nin tarihi kasırlarında, hayalinizdeki organizasyonu kuruyoruz.",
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
      initialValue: "Hakkımızda",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "pageSubtitle",
      title: "Giriş Alt Başlığı",
      type: "text",
      rows: 2,
      group: "content",
      initialValue: "Boğaziçi'nin tarihi kasırlarında, hayalinizdeki organizasyonu kuruyoruz.",
    }),
    defineField({
      name: "body",
      title: "Detaylı İçerik",
      type: "array",
      of: [{ type: "block" }],
      group: "content",
      initialValue: [
        {
          _type: "block",
          _key: "aboutBodyInitial",
          style: "normal",
          markDefs: [],
          children: [
            {
              _type: "span",
              _key: "aboutBodyInitialSpan",
              text: "Azra Organizasyon, Boğaziçi'nin tarihi kasırlarında ve İstanbul'un seçkin mekanlarında, çiftlerin ve kurumların hayalindeki organizasyonu gerçekleştirmek için kuruldu. Ekibimiz, mekan seçiminden davet gününün son detayına kadar süreci uçtan uca yönetir.",
            },
          ],
        },
      ],
    }),
    defineField({
      name: "mainImage",
      title: "Ana Görsel (Yandaki Resim)",
      type: "image",
      group: "content",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt Metni", type: "string", validation: (Rule) => Rule.required() })],
    }),
    // SEO Group
    defineField({ name: "seo", title: "SEO", type: "seo", group: "seo" }),
  ],
});
