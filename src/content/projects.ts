/**
 * CONTEÚDO EDITÁVEL — Projetos
 *
 * Trabalhos reais de Raul Ramos, do mais recente para o mais antigo.
 * As descrições seguem o que cada site de fato entrega: sem clientes,
 * números ou resultados inventados.
 *
 * `image`: captura da página inicial em /public/images/projects/ (1440×900).
 * `url`: endereço publicado; exibe o link "Ver site".
 */
export interface Project {
  id: string;
  name: string;
  /** segmento/local do negócio, exibido como contexto */
  context: string;
  description: string;
  image: string;
  url?: string;
}

export const projects: Project[] = [
  {
    id: "db-barbearia",
    name: "Barbearia Arthur Moisés",
    context: "Barbearia · Santos/SP",
    description: "Site com agendamento online, serviços com fotos e galeria de cortes, para clientes marcarem o horário sem precisar ligar.",
    image: "/images/projects/db-barbearia.jpg",
    url: "https://db-barbearia.vercel.app/",
  },
  {
    id: "zeus-bar",
    name: "Zeus Bar",
    context: "Bar · Gonzaga, Santos/SP",
    description: "Cardápio em 3D com realidade aumentada, pedidos que vão direto para a cozinha, reservas online e painel com métricas do bar.",
    image: "/images/projects/zeus-bar.jpg",
    url: "https://zeus-bar.vercel.app/",
  },
  {
    id: "katsuya",
    name: "Katsuya Sushi",
    context: "Restaurante japonês · Praia Grande/SP",
    description: "Cardápio com os pratos em 3D na mesa, delivery pelo WhatsApp, reservas e painel de controle de mesas e comandas.",
    image: "/images/projects/katsuya.jpg",
    url: "https://katsuya-ochre.vercel.app/",
  },
  {
    id: "infinity-containers",
    name: "Infinity Containers",
    context: "Venda e locação de containers",
    description: "Site institucional com domínio próprio: catálogo de containers, projetos personalizados, serviços e pedido de orçamento.",
    image: "/images/projects/infinity-containers.jpg",
    url: "https://www.infinitycontainers.com.br/",
  },
  {
    id: "top3",
    name: "TOP III Refrigeração",
    context: "Refrigeração comercial",
    description: "Vitrine de produtos com busca e carrinho de orçamento, páginas de assistência técnica e obras, e atendimento pelo WhatsApp.",
    image: "/images/projects/top3.jpg",
    url: "https://top3-nu.vercel.app/",
  },
  {
    id: "nakafit",
    name: "Nakafit",
    context: "Aplicativo de saúde e treino",
    description: "App de diário alimentar com calorias, macros, peso, água e metas, usando a tabela brasileira de alimentos.",
    image: "/images/projects/nakafit.jpg",
  },
  {
    id: "franca-joias",
    name: "França Jóias",
    context: "Joalheria · Marília/SP",
    description:
      "Showroom digital de luxo para joalheria especializada em alianças: catálogo conectado ao Supabase, visualizador de modelos 3D e painel administrativo completo.",
    image: "/images/projects/franca-joias.jpg",
    url: "https://fran-a-joias.vercel.app/",
  },
  {
    id: "guaru-print",
    name: "Guaru Print",
    context: "Gráfica e comunicação visual · Guarujá/SP",
    description:
      "Site com ferramentas reais para uma gráfica: orçamento inteligente em 5 etapas, upload validado de arte, calculadora de medidas e simulador visual em canvas.",
    image: "/images/projects/guaru-print.jpg",
    url: "https://guaru-print-vkwb.vercel.app/",
  },
  {
    id: "ja-odontologia",
    name: "J.A Odontologia Estética",
    context: "Clínica odontológica · Santos/SP",
    description: "Site institucional e de captação de pacientes com luxury minimalism, scroll cinematográfico e agendamento direto pelo WhatsApp.",
    image: "/images/projects/ja-odontologia.jpg",
    url: "https://odonto-rho-two.vercel.app/",
  },
  {
    id: "barbara-presentes",
    name: "Bárbara Presentes",
    context: "Perfumaria e presentes",
    description: "Boutique digital com direção de arte cinematográfica: catálogo por coleções, quiz de fragrâncias e pedidos com mensagem pronta no WhatsApp.",
    image: "/images/projects/barbara-presentes.jpg",
  },
  {
    id: "taty-imperio",
    name: "Taty Império dos Vestidos",
    context: "Locação de vestidos de festa · Santos/SP",
    description: "Site premium para boutique de locação de vestidos: desfile em scroll horizontal, catálogo com filtros e agendamento pelo WhatsApp.",
    image: "/images/projects/taty-imperio.jpg",
    url: "https://taty-imperio1.vercel.app/",
  },
  {
    id: "don-roberto",
    name: "Don Roberto",
    context: "Joalheria · Los Angeles",
    description: "Galeria digital imersiva para joalheria, com cenas em Three.js e narrativa visual — “Crafted Beyond Time”.",
    image: "/images/projects/don-roberto.jpg",
    url: "https://don-roberto-phi.vercel.app/",
  },
];
