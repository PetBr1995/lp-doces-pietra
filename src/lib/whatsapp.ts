import { site } from "@/lib/site";

/**
 * Monta link do WhatsApp (wa.me) a partir do telefone configurado em `src/lib/site.ts`.
 */
export function buildWhatsAppUrl(message: string): string {
  const digits = site.phone.replace(/\D/g, "");
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${digits}?text=${encoded}`;
}

export function buildSelectedItemsWhatsAppUrl(selectedItems: string[]): string {
  if (selectedItems.length === 0) {
    return buildWhatsAppUrl(
      "Olá, Doces da Pietra! Gostaria de solicitar um orçamento e consultar disponibilidade de data.",
    );
  }

  const list = selectedItems.map((item) => `• ${item}`).join("\n");
  return buildWhatsAppUrl(
    `Olá, Doces da Pietra! Gostaria de solicitar um orçamento para os seguintes doces:\n\n${list}\n\nPoderia me informar valores e disponibilidade?`,
  );
}
