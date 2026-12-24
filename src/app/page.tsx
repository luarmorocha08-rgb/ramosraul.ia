import Image from "next/image";
import Header from "@/components/Header";
import ServiceCard from "@/components/ServiceCard";
import { ArrowIcon, CategoryGlyph, InstagramIcon, Logo, MailIcon, WhatsAppIcon } from "@/components/icons";
import { site, whatsappLink } from "@/config/site";
import { projects } from "@/content/projects";
import { serviceCategories, serviceCount } from "@/content/services";

const steps = [
  { title: "Você escolhe o serviço", text: "Toque em “Quero este serviço” no que faz sentido para o seu negócio." },
  { title: "A gente conversa no WhatsApp", text: "Você conta o que precisa e eu tiro as dúvidas, sem formulário longo." },
  { title: "Proposta e prazo", text: "Você recebe o escopo, o valor e a data de entrega antes de começar." },
  { title: "Desenvolvimento e entrega", text: "Acompanhe cada etapa até o projeto no ar, com ajustes incluídos." },
];

const helpLink = whatsappLink("Olá, Raul! Vim pelo seu site e ainda não sei qual serviço escolher. Pode me ajudar?");

export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo">
        {/* ── Início ───────────────────────────────────────── */}
        <section id="inicio" className="border-b border-line">
          <div className="container-x grid items-center gap-10 py-14 md:grid-cols-[1.25fr_1fr] md:py-20">
            <div className="hero-in">
              <p className="kicker">{site.role}</p>
              <h1 className="mt-4 text-[clamp(2.2rem,6vw,3.9rem)] font-bold leading-[1.04]">
                Sites, sistemas e <span className="text-shimmer">inteligência artificial</span> para o seu negócio.
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-bone/70">
                Escolha o serviço, toque no botão e fale direto comigo no WhatsApp. Sem enrolação.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#servicos" className="btn btn-primary">
                  Ver serviços <ArrowIcon className="size-4" />
                </a>
                <a href={site.whatsapp.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  <WhatsAppIcon className="size-5 text-whatsapp" /> Falar no WhatsApp
                </a>
              </div>
              <p className="mt-6 text-sm text-steel">{site.slogan}</p>
            </div>
            <div className="relative mx-auto w-full max-w-[380px]">
              <div className="photo-glow" aria-hidden />
              <div className="photo-ring" aria-hidden />
              <Image
                src="/images/raul-ramos.jpg"
                alt="Raul Ramos"
                width={880}
                height={1100}
                priority
                sizes="(min-width: 768px) 380px, 90vw"
                className="relative aspect-[4/5] w-full rounded-3xl object-cover"
              />
              <div className="card float absolute -bottom-5 left-4 right-4 flex items-center gap-3 px-4 py-3 shadow-[0_16px_40px_-16px_rgb(0_0_0/0.8)]">
                <span className="ping relative isolate size-2.5 shrink-0 rounded-full bg-whatsapp" aria-hidden />
                <p className="text-sm text-bone/80">
                  Atendimento direto com quem desenvolve: <strong className="text-bone">Raul Ramos</strong>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Atalhos por categoria ────────────────────────── */}
        <section aria-label="Escolha por categoria" className="border-b border-line bg-ink-2/50">
          <div className="container-x py-10">
            <h2 className="text-center text-2xl font-semibold md:text-3xl">O que você precisa?</h2>
            <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
              {serviceCategories.map((c) => (
                <li key={c.slug}>
                  <a
                    href={`#${c.slug}`}
                    className="card card-hover flex h-full flex-col gap-3 p-4 hover:bg-night/60 md:p-5"
                  >
                    <span className="grid size-11 place-items-center rounded-xl bg-signal/10 text-signal">
                      <CategoryGlyph icon={c.icon} className="size-6" />
                    </span>
                    <span>
                      <span className="block font-display text-base font-semibold md:text-lg">{c.name}</span>
                      <span className="mt-0.5 block text-xs leading-snug text-bone/55 md:text-sm">{c.tagline}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Serviços ─────────────────────────────────────── */}
        <section id="servicos" className="container-x py-16 md:py-20">
          <p className="kicker">Serviços</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">{serviceCount} soluções para tirar sua ideia do papel</h2>
          <p className="mt-3 max-w-2xl text-bone/65">Encontrou o que precisa? Toque em “Quero este serviço” e a conversa já começa com o serviço escolhido.</p>

          <div className="mt-12 space-y-16">
            {serviceCategories.map((c) => (
              <div key={c.slug} id={c.slug} className="scroll-mt-24">
                <div className="flex items-center gap-3 border-b border-line pb-4">
                  <span className="grid size-10 place-items-center rounded-xl bg-signal/10 text-signal">
                    <CategoryGlyph icon={c.icon} className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-2xl font-semibold">{c.name}</h3>
                    <p className="text-sm text-bone/55">{c.tagline}</p>
                  </div>
                </div>
                <ul className="mt-6 grid grid-flow-row-dense grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
                  {c.services.map((s) => (
                    <ServiceCard key={s.name} service={s} />
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="card mt-16 flex flex-col items-start justify-between gap-5 border-signal/30 bg-night/50 p-6 md:flex-row md:items-center md:p-8">
            <div>
              <h3 className="text-2xl font-semibold">Não sabe qual escolher?</h3>
              <p className="mt-1 text-bone/65">Me conta sobre o seu negócio e eu indico o melhor caminho.</p>
            </div>
            <a href={helpLink} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp shrink-0">
              <WhatsAppIcon className="size-5" /> Me ajude a escolher
            </a>
          </div>
        </section>

        {/* ── Projetos ─────────────────────────────────────── */}
        <section id="projetos" className="border-y border-line bg-ink-2/50">
          <div className="container-x py-16 md:py-20">
            <p className="kicker">Projetos</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Alguns trabalhos recentes</h2>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((p) => (
                <li key={p.id} className="card card-hover reveal group flex flex-col overflow-hidden">
                  <div className="overflow-hidden">
                    <Image
                      src={p.image}
                      alt={`Página inicial do site ${p.name}`}
                      width={1440}
                      height={900}
                      sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                      className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="flex items-center gap-2 text-xs text-bone/50">
                      {p.isNew && <span className="rounded-full bg-signal/15 px-2 py-0.5 font-semibold text-signal">Novo</span>}
                      {p.context}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold">{p.name}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-bone/65">{p.description}</p>
                    {p.url && (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-signal hover:underline"
                        aria-label={`Ver o site ${p.name}`}
                      >
                        Ver site <ArrowIcon className="size-3.5" />
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── E-book ───────────────────────────────────────── */}
        <section aria-label="E-book de prompts" className="container-x py-14">
          <a href="/prompts" className="card group flex flex-col items-start justify-between gap-4 p-6 transition-colors hover:border-copper/60 md:flex-row md:items-center md:p-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-copper">E-book</p>
              <h2 className="mt-2 text-2xl font-semibold">46 prompts para criar sites com IA</h2>
              <p className="mt-1 text-bone/65">Prompts separados por nicho, com tutorial ilustrado.</p>
            </div>
            <span className="btn btn-ghost shrink-0 group-hover:border-copper">
              Conhecer o e-book <ArrowIcon className="size-4" />
            </span>
          </a>
        </section>

        {/* ── Como funciona ────────────────────────────────── */}
        <section id="como-funciona" className="container-x pb-16 md:pb-20">
          <p className="kicker">Como funciona</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">Simples do começo ao fim</h2>
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="card card-hover reveal p-6">
                <span className="font-display text-3xl font-bold text-signal">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-bone/65">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Contato ──────────────────────────────────────── */}
        <section id="contato" className="border-t border-line bg-night/40">
          <div className="container-x py-16 text-center md:py-20">
            <h2 className="text-3xl font-bold md:text-5xl">Vamos tirar sua ideia do papel?</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-bone/70">Me chama no WhatsApp e me conta o que você precisa.</p>
            <a href={site.whatsapp.url} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp mt-8 !min-h-14 !px-8 !text-lg">
              <WhatsAppIcon className="size-6" /> Chamar no WhatsApp
            </a>
            <p className="mt-3 text-sm text-bone/55">{site.whatsapp.display}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !min-h-11 !text-sm">
                <InstagramIcon className="size-4" /> {site.instagram.handle}
              </a>
              <a href={site.email.url} className="btn btn-ghost !min-h-11 !text-sm">
                <MailIcon className="size-4" /> {site.email.address}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-8 text-sm text-bone/55 md:flex-row">
          <div className="flex items-center gap-2.5">
            <Logo className="size-6 text-bone" />
            <span>
              © {new Date().getFullYear()} {site.name} · {site.slogan}
            </span>
          </div>
          <nav aria-label="Rodapé" className="flex gap-5">
            <a href="/prompts" className="hover:text-bone">E-book</a>
            <a href="/privacidade" className="hover:text-bone">Privacidade</a>
          </nav>
        </div>
      </footer>

      {/* Botão flutuante do WhatsApp (no celular o cabeçalho fixo já mostra o botão) */}
      <a
        href={site.whatsapp.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
        className="ping isolate fixed bottom-5 right-5 z-50 hidden size-14 md:grid place-items-center rounded-full bg-whatsapp text-[#06210f] shadow-[0_10px_30px_-6px_rgb(37_211_102/0.6)] transition-transform hover:scale-105"
      >
        <WhatsAppIcon className="size-7" />
      </a>
    </>
  );
}
