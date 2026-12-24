import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Como Raul Ramos trata os dados de quem entra em contato pelo site.",
  alternates: { canonical: "/privacidade" },
};

export default function PrivacyPage() {
  return (
    <main id="main" className="container-x max-w-3xl py-24">
      <Link href="/" className="text-sm font-semibold text-signal hover:underline">
        ← Voltar ao site
      </Link>
      <h1 className="mt-8 font-display text-5xl font-semibold tracking-tight">Política de Privacidade</h1>
      <div className="mt-10 space-y-8 leading-relaxed text-bone/75">
        <section>
          <h2 className="mb-3 font-display text-2xl text-bone">Dados coletados</h2>
          <p>
            Este site não tem formulários nem cadastro e não coleta dados pessoais. Quando você toca em um botão de contato, a conversa acontece no WhatsApp, no
            Instagram ou no seu e-mail, e as informações que você enviar por lá são usadas apenas para responder ao seu pedido. Elas não são vendidas nem
            compartilhadas para fins de marketing.
          </p>
        </section>
        <section>
          <h2 className="mb-3 font-display text-2xl text-bone">Cookies</h2>
          <p>Este site não usa cookies de publicidade nem ferramentas de rastreamento.</p>
        </section>
        <section>
          <h2 className="mb-3 font-display text-2xl text-bone">Seus direitos (LGPD)</h2>
          <p>
            Você pode solicitar acesso, correção ou exclusão dos seus dados a qualquer momento pelo{" "}
            <a href={site.instagram.url} className="text-signal hover:underline" target="_blank" rel="noopener noreferrer">
              Instagram {site.instagram.handle}
            </a>
            {" "}
            ou pelo e-mail{" "}
            <a href={site.email.url} className="text-signal hover:underline">
              {site.email.address}
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
