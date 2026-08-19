import { defineField, defineType } from "sanity";

export const homePageType = defineType({
  name: "homePage",
  title: "Ana Sayfa",
  type: "document",
  groups: [
    { name: "hero", title: "Hero Bölümü" },
    { name: "about", title: "Hakkımızda Önizleme" },
    { name: "services", title: "Hizmetler Önizleme" },
    { name: "projects", title: "Galeri Önizleme" },
    { name: "blog", title: "Blog Önizleme" },
    { name: "seo", title: "SEO Ayarları" },
  ],
  fields: [
    // Hero Group
    defineField({
      name: "heroTitle",
      title: "Hero Başlık",
      type: "string",
      group: "hero",
      initialValue: "Düğününüzü tarihin içinde kurguluyoruz",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "heroSubtitle",
      title: "Hero Alt Başlık",
      type: "text",
      rows: 3,
      group: "hero",
      initialValue:
        "Boğaziçi'nin tarihi kasırları ve İstanbul'un en prestijli mekanlarında, davetinizin her detayını uçtan uca yönetiyoruz.",
    }),
    defineField({
      name: "heroImages",
      title: "Hero Görselleri (Slider)",
      description: "Birden fazla görsel eklerseniz hero bölümü otomatik olarak kayan bir slider'a dönüşür.",
      type: "array",
      group: "hero",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [defineField({ name: "alt", title: "Alt Metni", type: "string", validation: (Rule) => Rule.required() })],
        },
      ],
      validation: (Rule) => Rule.min(1),
    }),
    defineField({ name: "heroCtaLabel", title: "Hero Buton Metni", type: "string", group: "hero", initialValue: "Teklif Alın" }),
    defineField({
      name: "heroCtaLink",
      title: "Hero Buton Linki",
      type: "object",
      group: "hero",
      fields: [
        defineField({
          name: "linkType",
          title: "Link Tipi",
          type: "string",
          options: {
            list: [
              { title: "İç Sayfa (Önerilen)", value: "internal" },
              { title: "Manuel Link", value: "manual" },
            ],
            layout: "radio",
          },
          initialValue: "internal",
        }),
        defineField({
          name: "internal",
          title: "İç Sayfa Seç",
          type: "reference",
          to: [
            { type: "service" },
            { type: "project" },
            { type: "blogPost" },
            { type: "aboutPage" },
            { type: "contactPage" },
          ],
          hidden: ({ parent }) => parent?.linkType !== "internal",
        }),
        defineField({
          name: "manual",
          title: "Manuel Link",
          type: "string",
          description: "Örn: /blog, /galeri veya https://google.com (Link başındaki / işaretini unutmayın)",
          hidden: ({ parent }) => parent?.linkType !== "manual",
        }),
      ],
    }),

    // About Preview Group
    defineField({ name: "aboutTitle", title: "Hakkımızda Bölüm Başlığı", type: "string", group: "about", initialValue: "Hakkımızda" }),
    defineField({
      name: "aboutSubtitle",
      title: "Hakkımızda Bölüm Alt Başlığı",
      type: "text",
      rows: 2,
      group: "about",
      description: "Başlığın altında görünen kısa tanıtım cümlesi.",
    }),
    defineField({
      name: "aboutText",
      title: "Hakkımızda Kısa Yazı",
      type: "array",
      of: [{ type: "block" }],
      group: "about",
      initialValue: [
        {
          _type: "block",
          _key: "aboutTextInitial",
          style: "normal",
          markDefs: [],
          children: [
            {
              _type: "span",
              _key: "aboutTextInitialSpan",
              text: "14 yılı aşkın süredir Boğaziçi'nin tarihi kasırlarında ve İstanbul'un prestijli mekanlarında, davetlerin her aşamasını titizlikle yönetiyoruz. Her organizasyonu, çiftin hikayesine özel bir kurguyla hayata geçiriyoruz.",
            },
          ],
        },
      ],
    }),
    defineField({
      name: "aboutImage",
      title: "Hakkımızda Görseli",
      type: "image",
      group: "about",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt Metni", type: "string" })],
    }),
    defineField({ name: "aboutCtaLabel", title: "Daha Fazla Buton Metni", type: "string", group: "about", initialValue: "Devamını Oku" }),
    defineField({ name: "aboutCtaLink", title: "Buton Linki", type: "string", group: "about", initialValue: "/hakkimizda" }),

    // Services Preview Group
    defineField({ name: "servicesTitle", title: "Hizmetler Bölüm Başlığı", type: "string", group: "services", initialValue: "Hizmetlerimiz" }),
    defineField({
      name: "servicesSubtitle",
      title: "Hizmetler Bölüm Alt Başlığı",
      type: "text",
      rows: 2,
      group: "services",
      initialValue: "Söz ve nişandan nikaha, kasır düğünlerinden mezuniyete kadar davetinizin her aşaması.",
    }),
    defineField({
      name: "featuredServices",
      title: "Öne Çıkan Hizmetler",
      description: "Ana sayfada gösterilecek hizmetleri seçin ve sıralayın (Sürükleyip bırakarak sıralayabilirsiniz).",
      type: "array",
      group: "services",
      of: [{ type: "reference", to: [{ type: "service" }] }],
    }),

    // Galeri Preview Group (şema alan adları "project" olarak kalıyor, sadece Studio etiketleri Galeri)
    defineField({ name: "projectsTitle", title: "Galeri Bölüm Başlığı", type: "string", group: "projects", initialValue: "Galeri" }),
    defineField({
      name: "projectsSubtitle",
      title: "Galeri Bölüm Alt Başlığı",
      type: "text",
      rows: 2,
      group: "projects",
      initialValue: "Gerçekleştirdiğimiz organizasyonlardan kareler.",
    }),
    defineField({
      name: "featuredProjects",
      title: "Öne Çıkan Galeri Kayıtları",
      description: "Ana sayfada gösterilecek galeri kayıtlarını seçin ve sıralayın.",
      type: "array",
      group: "projects",
      of: [{ type: "reference", to: [{ type: "project" }] }],
    }),

    // Blog Preview Group
    defineField({ name: "blogTitle", title: "Blog Bölüm Başlığı", type: "string", group: "blog", initialValue: "Blog" }),
    defineField({
      name: "blogSubtitle",
      title: "Blog Bölüm Alt Başlığı",
      type: "text",
      rows: 2,
      group: "blog",
      initialValue: "Organizasyon fikirleri, mekan önerileri ve düğün hazırlık rehberi.",
    }),
    defineField({
      name: "featuredPosts",
      title: "Öne Çıkan Blog Yazıları",
      description: "Ana sayfada gösterilecek blog yazılarını seçin ve sıralayın. Boş bırakılırsa en son eklenen blog yazıları otomatik gösterilir.",
      type: "array",
      group: "blog",
      of: [{ type: "reference", to: [{ type: "blogPost" }] }],
    }),

    // SEO Group
    defineField({ name: "seo", title: "SEO", type: "seo", group: "seo" }),
  ],
});
