import { expect, test } from "@playwright/test";
import { projects } from "../../src/content/projects";
import { serviceCategories, serviceCount } from "../../src/content/services";

test("página carrega leve: sem 3D, sem canvas e sem rolagem horizontal", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("inteligência artificial");
  await expect(page.locator("canvas")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(errors).toEqual([]);
});

test("todos os serviços aparecem, cada um com botão para o WhatsApp com a mensagem certa", async ({ page }) => {
  await page.goto("/");
  const buttons = page.getByRole("link", { name: /^Quero .*: falar no WhatsApp$/ });
  await expect(buttons).toHaveCount(serviceCount);
  for (const c of serviceCategories) {
    for (const s of c.services) {
      const href = await page.getByRole("link", { name: `Quero ${s.name}: falar no WhatsApp` }).getAttribute("href");
      const url = new URL(href!);
      expect(url.hostname).toBe("wa.me");
      expect(url.searchParams.get("text")).toContain(s.name);
    }
  }
});

test("sem preços na página", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("main")).not.toContainText(/R\$\s?\d/);
});

test("atalhos de categoria levam à seção certa", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /Automação Menos trabalho manual/ }).click();
  await expect(page).toHaveURL(/#automacao$/);
  await expect(page.getByRole("heading", { name: "Automação", level: 3 })).toBeInViewport();
});

test("'O que está incluído' abre a lista do plano", async ({ page }) => {
  await page.goto("/");
  const card = page.locator("li", { has: page.getByRole("heading", { name: "Site profissional" }) });
  await expect(card.getByText("Entrega em até 15 dias úteis")).toBeHidden();
  await card.getByText("O que está incluído").click();
  await expect(card.getByText("Entrega em até 15 dias úteis")).toBeVisible();
});

test("WhatsApp sempre à mão: cabeçalho, contato e botão flutuante", async ({ page }) => {
  await page.goto("/");
  const wa = page.locator('a[href^="https://wa.me/5513991776049"]');
  expect(await wa.count()).toBeGreaterThanOrEqual(serviceCount + 4);
  await expect(page.getByRole("link", { name: "Falar no WhatsApp" }).last()).toBeVisible();
});

test("projetos reais com imagem e link para o site publicado", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#projetos img")).toHaveCount(projects.length);
  expect(projects.length).toBe(11);
  expect(projects.some((p) => p.id === "nakafit")).toBe(false);
  await expect(page.locator("#projetos").getByText("Novo", { exact: true })).toHaveCount(5);
  await expect(page.getByRole("link", { name: /^Ver o site / })).toHaveCount(projects.filter((p) => p.url).length);
  const href = await page.getByRole("link", { name: "Ver o site Zeus Bar" }).getAttribute("href");
  expect(href).toBe("https://zeus-bar.vercel.app/");
});

test("e-book e privacidade continuam no ar", async ({ page, request }) => {
  expect((await request.get("/prompts")).status()).toBe(200);
  await page.goto("/privacidade");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Política de Privacidade");
  await expect(page.locator("main")).not.toContainText("AI Lab");
});

test("SEO: robots, sitemap, imagem de compartilhamento e dados estruturados", async ({ page, request, isMobile }) => {
  test.skip(isMobile, "uma vez basta");
  expect(await (await request.get("/sitemap.xml")).text()).toContain("/privacidade");
  expect((await request.get("/opengraph-image")).headers()["content-type"]).toBe("image/png");
  await page.goto("/");
  const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(ld["@type"]).toBe("ProfessionalService");
  expect(JSON.stringify(ld)).not.toMatch(/price/i);
});
