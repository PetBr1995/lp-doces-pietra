import Link from "next/link";
import Logo from "@/components/Logo";
import { site } from "@/lib/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export default function Footer() {
  const waUrl = buildWhatsAppUrl("Olá, Doces da Pietra! Vim pelo site e gostaria de mais informações.");

  return (
    <footer
      id="contato"
      className="border-t border-gold-light/20 bg-surface-cocoa-deep pb-24 pt-14 text-ink-on-dark lg:pb-12"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-3">
        <div className="flex flex-col items-start">
          <div className="flex items-center gap-3">
            <Logo className="h-16 w-16" decorative />
            <div>
              <p className="font-display text-lg font-semibold text-ink-on-dark">{site.name}</p>
              <p className="text-xs italic text-gold-light">{site.slogan}</p>
            </div>
          </div>
          <p className="mt-4 max-w-xs text-xs leading-relaxed text-ink-on-dark-muted">
            Delícias caseiras feitas com amor: bolos, pudim, empadão e doces de Natal, sempre sob encomenda.
          </p>
        </div>

        <div>
          <h2 className="font-display text-sm font-semibold text-gold-light">Navegação</h2>
          <ul className="mt-3 space-y-2 text-xs text-ink-on-dark/80">
            <li>
              <Link href="#cardapio" className="hover:text-gold-light">
                Cardápio
              </Link>
            </li>
            <li>
              <Link href="#sobre" className="hover:text-gold-light">
                Sobre a Doces da Pietra
              </Link>
            </li>
            <li>
              <Link href="#como-encomendar" className="hover:text-gold-light">
                Como encomendar
              </Link>
            </li>
            <li>
              <Link href="#duvidas" className="hover:text-gold-light">
                Perguntas frequentes
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-semibold text-gold-light">Atendimento</h2>
          <ul className="mt-3 space-y-2 text-xs text-ink-on-dark/80">
            <li>
              Região: {site.address.city} — {site.address.state}
            </li>
            <li>Horário: [Seg a Sáb, 9h às 18h]</li>
            <li>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink-on-dark underline decoration-berry underline-offset-4 hover:text-gold-light"
              >
                WhatsApp: {site.phone}
              </a>
            </li>
            <li>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold-light"
              >
                Instagram: {site.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-6xl border-t border-gold-light/15 px-4 pt-6 text-center text-[11px] text-ink-on-dark/55 sm:px-6">
        © {new Date().getFullYear()} {site.name}. Todos os direitos reservados.
      </div>
    </footer>
  );
}
