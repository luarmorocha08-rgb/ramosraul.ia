import { serviceMessage, whatsappLink } from "@/config/site";
import type { Service } from "@/content/services";
import { CheckIcon, ChevronIcon, WhatsAppIcon } from "./icons";

/** Um serviço: o que é, o que inclui (quando houver) e um botão direto para o WhatsApp. */
export default function ServiceCard({ service }: { service: Service }) {
  return (
    <li className={`card card-hover reveal relative flex flex-col p-6 ${service.highlight ? "border-signal/50" : ""}`}>
      {service.highlight && (
        <span className="absolute -top-3 left-6 rounded-full bg-signal px-3 py-1 text-xs font-semibold text-ink">{service.highlight}</span>
      )}
      <h4 className="font-display text-xl font-semibold">{service.name}</h4>
      <p className="mt-2 text-[0.95rem] leading-relaxed text-bone/65">{service.description}</p>

      {service.features && (
        <details className="included mt-4 rounded-xl border border-line bg-ink/60">
          <summary className="flex items-center justify-between px-4 py-3 text-sm font-medium text-bone/85">
            O que está incluído
            <ChevronIcon className="chev size-4 text-signal transition-transform" />
          </summary>
          <ul className="space-y-2 px-4 pb-4 text-sm text-bone/70">
            {service.features.map((f) => (
              <li key={f} className="flex gap-2">
                <CheckIcon className="mt-0.5 size-4 shrink-0 text-signal" />
                {f}
              </li>
            ))}
          </ul>
        </details>
      )}

      <a
        href={whatsappLink(serviceMessage(service.name))}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-whatsapp mt-6 w-full"
        aria-label={`Quero ${service.name}: falar no WhatsApp`}
      >
        <WhatsAppIcon className="size-5" />
        Quero este serviço
      </a>
    </li>
  );
}
