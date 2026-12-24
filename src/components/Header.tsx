import { navItems, site } from "@/config/site";
import { Logo, WhatsAppIcon } from "./icons";

/** Cabeçalho fixo: marca, atalhos e o botão do WhatsApp sempre à mão. */
export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/90 backdrop-blur-md">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-full focus:bg-signal focus:px-4 focus:py-2 focus:text-ink">
        Pular para o conteúdo
      </a>
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <a href="#inicio" className="flex items-center gap-2.5" aria-label={`${site.name} — início`}>
          <Logo className="size-8 text-bone" />
          <span className="font-display text-base font-semibold tracking-tight">{site.name}</span>
        </a>
        <nav aria-label="Navegação principal" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="rounded-full px-3.5 py-2 text-sm text-bone/70 transition-colors hover:bg-bone/5 hover:text-bone">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href={site.whatsapp.url} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp !min-h-10 !px-4 !text-sm">
          <WhatsAppIcon className="size-4" />
          <span className="hidden sm:inline">Falar no WhatsApp</span>
          <span className="sm:hidden">WhatsApp</span>
        </a>
      </div>
    </header>
  );
}
