import { serviceMessage, whatsappLink } from "@/config/site";
import type { Service } from "@/content/services";
import { CheckIcon, ChevronIcon, WhatsAppIcon } from "./icons";

/** Um serviço: o que é, o que inclui (quando houver) e um botão direto para o WhatsApp. */
export default function ServiceCard({ service }: { service: Service }) {
  return (
    <li className={`card card-hover reveal relative flex flex-col p-3.5 sm:p-6 max-lg:has-[details[open]]:col-span-2 ${service.highlight ? "border-signal/50" : ""}`}>
      {service.highlight && (
        <span className="absolute -top-3 left-3.5 rounded-full bg-signal px-2.5 py-1 text-[0.7rem] sm:left-6 sm:px-3 sm:text-xs font-semibold text-ink">{service.highlight}</span>
      )}
      <h4 className="font-display text-base leading-tight font-semibold sm:text-xl">{service.name}</h4>
      <p className="mt-1.5 text-[0.8rem] leading-snug text-bone/65 sm:mt-2 sm:text-[0.95rem] sm:leading-relaxed">{service.description}</p>

      {service.features && (
        <details className="included mt-3 rounded-xl sm:mt-4 border border-line bg-ink/60">
          <summary className="flex items-center justify-between gap-1 px-2.5 py-2.5 text-xs font-medium sm:px-4 sm:py-3 sm:text-sm text-bone/85">
            O que está incluído
            <ChevronIcon className="chev size-4 text-signal transition-transform" />
          </summary>
          <ul className="space-y-2 px-2.5 pb-3 text-xs text-bone/70 sm:px-4 sm:pb-4 sm:text-sm">
            {service.features.map((f) => (
              <li key={f} className="flex gap-2">
                <CheckIcon className="mt-0.5 size-3.5 shrink-0 sm:size-4 text-signal" />
                {f}
              </li>
            ))}
          </ul>
        </details>
      )}

      <div className="min-h-4 flex-1 sm:min-h-6" aria-hidden />
      <a
        href={whatsappLink(serviceMessage(service.name))}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-whatsapp w-full !min-h-11 !gap-1.5 !px-2.5 text-center !text-[0.8rem] !leading-tight sm:!min-h-12 sm:!gap-2.5 sm:!px-5 sm:!text-[0.98rem]"
        aria-label={`Quero ${service.name}: falar no WhatsApp`}
      >
        <WhatsAppIcon className="size-4 shrink-0 sm:size-5" />
        Quero este serviço
      </a>
    </li>
  );
}
