/**
 * Configuração central do site. Valores públicos vêm de NEXT_PUBLIC_*,
 * então podem ser lidos tanto no servidor quanto no cliente.
 */
const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5513991776049").replace(/\D/g, "");
const email = (process.env.NEXT_PUBLIC_CONTACT_EMAIL || "luarmorocha08@gmail.com").trim();

/**
 * URL pública: NEXT_PUBLIC_SITE_URL (domínio próprio) → domínio de produção
 * que a Vercel injeta automaticamente → localhost em desenvolvimento.
 */
function siteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

/** Link do WhatsApp com a mensagem já escrita. */
export function whatsappLink(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Mensagem padrão para um serviço escolhido no site. */
export function serviceMessage(service: string) {
  return `Olá, Raul! Vim pelo seu site e quero saber sobre: ${service}.`;
}

export const site = {
  name: "Raul Ramos",
  role: "Desenvolvedor de sites, sistemas e IA",
  slogan: "Pequenas ideias. Grandes resultados.",
  description:
    "Raul Ramos desenvolve sites, sistemas, automações e soluções com inteligência artificial para negócios. Escolha o serviço e fale direto pelo WhatsApp.",
  url: siteUrl(),
  locale: "pt_BR",
  instagram: { handle: "@ramosraul.ia", url: "https://www.instagram.com/ramosraul.ia/" },
  whatsapp: {
    number: whatsappNumber,
    display: whatsappNumber.replace(/^55(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3"),
    url: whatsappLink("Olá, Raul! Vim pelo seu site e quero conversar sobre um projeto."),
  },
  email: { address: email, url: `mailto:${email}` },
} as const;

export const navItems = [
  { href: "#servicos", label: "Serviços" },
  { href: "#projetos", label: "Projetos" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#contato", label: "Contato" },
] as const;
