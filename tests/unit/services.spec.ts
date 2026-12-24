import { expect, test } from "@playwright/test";
import { serviceMessage, site, whatsappLink } from "../../src/config/site";
import { serviceCategories, serviceCount } from "../../src/content/services";

test("catálogo tem as 4 categorias e os 21 serviços da Nexora", () => {
  expect(serviceCategories.map((c) => c.name)).toEqual(["Desenvolvimento", "Inteligência Artificial", "Automação", "Estratégia"]);
  expect(serviceCount).toBe(21);
  const names = serviceCategories.flatMap((c) => c.services.map((s) => s.name));
  expect(new Set(names).size).toBe(names.length);
  for (const c of serviceCategories) expect(c.slug).toMatch(/^[a-z-]+$/);
});

test("nenhum preço aparece no catálogo público", () => {
  const text = JSON.stringify(serviceCategories);
  expect(text).not.toMatch(/R\$\s?\d/);
});

test("link do WhatsApp usa o número do Raul e leva a mensagem do serviço", () => {
  expect(site.whatsapp.number).toBe("5513991776049");
  expect(site.whatsapp.display).toBe("(13) 99177-6049");
  const url = new URL(whatsappLink(serviceMessage("Site profissional")));
  expect(url.origin + url.pathname).toBe("https://wa.me/5513991776049");
  expect(url.searchParams.get("text")).toBe("Olá, Raul! Vim pelo seu site e quero saber sobre: Site profissional.");
});
