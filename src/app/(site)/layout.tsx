import { getLayoutData } from "@/lib/seo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const data = await getLayoutData();

  return (
    <>
      <Header settings={data?.settings} navigation={data?.navigation} />
      {/* Header artık `fixed` (flow'da yer kaplamıyor) — bu yüzden pt-20 ile telafi ediyoruz.
          Ana sayfadaki tam ekran Hero, bu boşluğu HeroSection içinde `-mt-20` ile iptal ederek
          header'ın altında değil, viewport'un en tepesinden başlıyor (header üzerinde şeffaf yüzer). */}
      <main className="pt-24">{children}</main>
      <Footer settings={data?.settings} navigation={data?.navigation} />
      {data?.settings?.contactInfo?.whatsappNumber && (
        <WhatsAppButton number={data.settings.contactInfo.whatsappNumber} />
      )}
    </>
  );
}
