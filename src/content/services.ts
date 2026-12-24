/**
 * CONTEÚDO EDITÁVEL — Serviços
 *
 * Mesmo catálogo da plataforma Nexora (categorias, serviços, descrições e o
 * que está incluído). Os preços ficam fora do site de propósito: o valor é
 * passado na conversa pelo WhatsApp.
 */
export type CategoryIcon = "code" | "brain" | "zap" | "compass";

export interface Service {
  name: string;
  description: string;
  /** O que está incluído (opcional). */
  features?: string[];
  /** Destaque visual (ex.: plano mais procurado). */
  highlight?: string;
}

export interface ServiceCategory {
  slug: string;
  name: string;
  tagline: string;
  icon: CategoryIcon;
  services: Service[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    slug: "desenvolvimento",
    name: "Desenvolvimento",
    tagline: "Sites, lojas, sistemas e aplicativos",
    icon: "code",
    services: [
      {
        name: "Site básico",
        description: "Página única para colocar a empresa na internet com rapidez.",
        features: [
          "Página única (one-page) com até 5 seções",
          "Layout responsivo para celular",
          "Botão flutuante de WhatsApp",
          "Formulário de contato",
          "Mapa com a localização",
          "Links para as redes sociais",
          "SEO básico (título, descrição e indexação no Google)",
          "1 rodada de ajustes",
          "Entrega em até 7 dias úteis",
        ],
      },
      {
        name: "Site profissional",
        description: "Site institucional rápido, responsivo e otimizado para buscas.",
        highlight: "Recomendado",
        features: [
          "Até 5 páginas (Início, Sobre, Serviços, Contato…)",
          "Design personalizado com a identidade da marca",
          "Layout responsivo e otimizado para velocidade",
          "Botão de WhatsApp e formulários de contato",
          "SEO on-page em todas as páginas",
          "Google Analytics e Search Console configurados",
          "Integração com Instagram e Google Meu Negócio",
          "Painel para editar textos e imagens",
          "2 rodadas de ajustes",
          "30 dias de suporte após a entrega",
          "Entrega em até 15 dias úteis",
        ],
      },
      {
        name: "Site premium",
        description: "Site completo com design exclusivo, conteúdo persuasivo e integrações.",
        features: [
          "Até 12 páginas + blog",
          "Design exclusivo com animações e microinterações",
          "Textos persuasivos (copywriting) em todas as páginas",
          "Blog com painel de publicação",
          "SEO avançado (dados estruturados, sitemap e performance)",
          "Integrações: CRM, agendamento online e pixel de anúncios",
          "Captura de leads integrada ao WhatsApp",
          "Painel completo para editar o site",
          "Treinamento da equipe para usar o painel",
          "3 rodadas de ajustes",
          "90 dias de suporte após a entrega",
          "Entrega em até 30 dias úteis",
        ],
      },
      { name: "Landing page", description: "Página de conversão focada em uma oferta ou campanha." },
      { name: "E-commerce", description: "Loja virtual com catálogo, carrinho, pagamentos e frete." },
      { name: "Sistema web", description: "Sistema sob medida para processos internos do seu negócio." },
      { name: "Aplicativo", description: "Aplicativo mobile ou PWA com experiência nativa." },
      { name: "Micro-SaaS", description: "Produto digital por assinatura com escopo enxuto." },
    ],
  },
  {
    slug: "inteligencia-artificial",
    name: "Inteligência Artificial",
    tagline: "Agentes, chatbots e atendimento com IA",
    icon: "brain",
    services: [
      { name: "Agente de IA", description: "Agente autônomo que executa tarefas e consulta os sistemas do seu negócio." },
      { name: "Chatbot inteligente", description: "Chat com IA treinado no conteúdo e nas regras do seu negócio." },
      { name: "Atendimento automatizado", description: "Atendimento 24h com triagem, respostas e transbordo para uma pessoa." },
      { name: "Assistente virtual", description: "Assistente interno para a equipe: busca, resumos e rotinas." },
      { name: "Integração com IA", description: "IA conectada aos sistemas que você já usa (CRM, ERP, planilhas)." },
    ],
  },
  {
    slug: "automacao",
    name: "Automação",
    tagline: "Menos trabalho manual, mais tempo para vender",
    icon: "zap",
    services: [
      { name: "Automação comercial", description: "Funil automatizado: captação, qualificação e follow-up." },
      { name: "Automação de atendimento", description: "Fluxos de WhatsApp e e-mail com respostas e agendamentos." },
      { name: "Integração entre plataformas", description: "Conexão entre ferramentas para eliminar retrabalho manual." },
      { name: "Fluxo operacional", description: "Automação de rotinas internas, relatórios e aprovações." },
    ],
  },
  {
    slug: "estrategia",
    name: "Estratégia",
    tagline: "Diagnóstico, vendas e processos",
    icon: "compass",
    services: [
      { name: "Consultoria digital", description: "Diagnóstico e plano de digitalização do negócio." },
      { name: "Estruturação comercial", description: "Processo de vendas, funil, scripts e indicadores." },
      { name: "Estratégia de aquisição", description: "Canais e campanhas para atrair clientes de forma previsível." },
      { name: "Otimização de processos", description: "Mapeamento e redesenho de processos com tecnologia." },
    ],
  },
];

export const serviceCount = serviceCategories.reduce((n, c) => n + c.services.length, 0);
