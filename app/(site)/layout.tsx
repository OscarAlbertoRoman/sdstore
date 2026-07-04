import type { ReactNode } from "react";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { SiteProviders } from "@/components/site/site-providers";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { getCategories } from "@/lib/data/products";

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const categorias = await getCategories();

  return (
    <SiteProviders>
      <Header categorias={categorias} />
      <main className="flex-1">{children}</main>
      <Footer categorias={categorias} />
      <WhatsAppButton />
    </SiteProviders>
  );
}
