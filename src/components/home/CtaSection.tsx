import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface CtaSectionProps {
  phone?: string;
}

export function CtaSection({ phone }: CtaSectionProps) {
  return (
    <section className="bg-ink py-20 md:py-28 text-center">
      <div className="container mx-auto px-4">
        <FadeIn direction="up">
          <h2 className="text-3xl md:text-4xl text-ivory max-w-2xl mx-auto">
            Hayalinizdeki organizasyonu birlikte planlayalım
          </h2>
          <p className="mt-4 text-ivory/70">Mekan seçiminden davet gününe kadar yanınızdayız.</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {phone && (
              <Button size="lg" render={<a href={`tel:${phone}`} />}>
                {phone}
              </Button>
            )}
            <Button
              variant="outline"
              size="lg"
              className="border-line-on-ink text-ivory hover:bg-ivory/10 hover:text-ivory"
              render={<Link prefetch={false} href="/iletisim" />}
            >
              Teklif Formu
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
