"use client";

import { useEffect, useState } from "react";
import { useOrderSelection } from "@/components/OrderProvider";
import { buildSelectedItemsWhatsAppUrl } from "@/lib/whatsapp";

export default function MobileStickyCta() {
  const [visible, setVisible] = useState(false);
  const { selectedItems } = useOrderSelection();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-gold/30 bg-surface-cream/95 px-4 py-3 shadow-lg backdrop-blur-md transition-transform duration-300 lg:hidden ${
        visible ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
    >
      <a
        href={buildSelectedItemsWhatsAppUrl(selectedItems)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-berry px-5 text-sm font-semibold text-white shadow-cta transition-colors hover:bg-berry-hover"
      >
        <span>
          {selectedItems.length > 0 ? "Enviar pedido no WhatsApp" : "Pedir orçamento no WhatsApp"}
        </span>
        {selectedItems.length > 0 && (
          <span className="rounded-full bg-surface-cocoa px-2 py-0.5 text-xs font-bold text-gold-light">
            {selectedItems.length}
          </span>
        )}
      </a>
    </div>
  );
}
