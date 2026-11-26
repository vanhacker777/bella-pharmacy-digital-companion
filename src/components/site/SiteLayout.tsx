import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { WhatsAppButton } from "./WhatsAppButton";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">{children}</main>
      <div className="pb-20 lg:pb-0"><Footer /></div>
      <WhatsAppButton />
    </div>
  );
}

export function PageHero({ title, image }: { title: string; image: string }) {
  return (
    <section className="px-3 pt-3 sm:px-4 sm:pt-4">
      <div
        className="relative mx-auto flex h-[200px] max-w-6xl items-end overflow-hidden rounded-3xl bg-cover bg-center sm:h-[280px] md:h-[340px]"
        style={{ backgroundImage: `url(${image})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-brand via-brand/50 to-transparent" />
        <h1 className="relative max-w-3xl p-6 font-display text-3xl font-bold text-brand-foreground sm:p-10 md:text-5xl">
          {title}
        </h1>
      </div>
    </section>
  );
}
