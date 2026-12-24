# Raul Ramos — Sites, sistemas e IA

Site de serviços de **Raul Ramos** ([@ramosraul.ia](https://www.instagram.com/ramosraul.ia/)): o cliente escolhe o serviço e toca em **“Quero este serviço”**, que abre o WhatsApp com a mensagem já escrita.

Feito para ser leve: sem 3D e sem JavaScript de efeitos. As animações (reflexo nos botões, anel de luz na foto, cards surgindo na rolagem) são só CSS e param para quem ativa "reduzir movimento" no sistema. Todas as páginas são estáticas.

## Começando

```bash
npm install
npm run dev        # http://localhost:3000
```

| Comando | O que faz |
|---|---|
| `npm run dev` | servidor de desenvolvimento |
| `npm run build` / `npm start` | build e servidor de produção |
| `npm run lint` / `npm run typecheck` | ESLint e TypeScript |
| `npm test` | testes (catálogo, links do WhatsApp e a página em desktop e celular). Rode `npm run build` antes |

Requer Node.js 20.9+.

## Onde editar

| O quê | Arquivo |
|---|---|
| Serviços (mesmo catálogo da Nexora, sem preços) | `src/content/services.ts` |
| Projetos do portfólio (do mais recente ao mais antigo) | `src/content/projects.ts` (capas 1440×900 em `public/images/projects/`) |
| WhatsApp, e-mail, Instagram, textos de SEO | `src/config/site.ts` |
| Página inicial | `src/app/page.tsx` |
| Cores e estilos | `src/app/globals.css` |
| E-book de prompts | `public/prompts/` (servido em `/prompts`) |

Para mudar um serviço, edite `services.ts`: o card, o botão do WhatsApp e os dados estruturados para o Google se atualizam juntos. Quando o catálogo mudar na plataforma Nexora, replique a mudança aqui.

## Configuração (opcional)

| Variável | Para quê | Padrão |
|---|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | número dos botões (só dígitos, com 55 e DDD) | `5513991776049` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | e-mail de contato | `luarmorocha08@gmail.com` |
| `NEXT_PUBLIC_SITE_URL` | domínio próprio (SEO e compartilhamento) | domínio `*.vercel.app` do projeto |

## Publicação

A Vercel publica automaticamente cada push na branch de produção do repositório. Nenhuma variável é obrigatória.

## Resultados medidos (Lighthouse 12)

| | Performance | Acessibilidade | Boas práticas | SEO |
|---|---|---|---|---|
| Celular | 93 | 100 | 100 | 100 |
| Computador | 100 | 100 | 100 | 100 |
