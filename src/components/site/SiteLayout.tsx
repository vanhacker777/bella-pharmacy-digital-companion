import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { WhatsAppButton } from "./WhatsAppButton";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export function PageHero({ title, image }: { title: string; image: string }) {
  return (
    <section
      className="relative flex h-[280px] items-center justify-center bg-cover bg-center md:h-[360px]"
      style={{ backgroundImage: `url(${image})` }}
    >
      <div className="absolute inset-0 bg-brand/55" />
      <h1 className="relative px-4 text-center font-display text-3xl font-bold uppercase tracking-wide text-brand-foreground drop-shadow-md md:text-5xl">
        {title}
      </h1>
    </section>
  );
}
