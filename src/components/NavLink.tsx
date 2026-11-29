import Link from "next/link";

export type NavItem = { label: string; href: string; active?: boolean };

export const leftLinks: NavItem[] = [
  { label: "Início", href: "#", active: true },
  { label: "Cardápio", href: "#cardapio" },
  { label: "Sobre", href: "#sobre" },
];

export const rightLinks: NavItem[] = [
  { label: "Como pedir", href: "#como-encomendar" },
  { label: "Dúvidas", href: "#duvidas" },
];

export default function NavLink({
  label,
  href,
  active,
  onClick,
}: NavItem & { onClick?: () => void }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`flex min-h-11 items-center justify-between rounded-2xl px-4 text-sm font-medium tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry ${
        active
          ? "bg-surface-blush font-semibold text-berry"
          : "text-ink-cocoa hover:bg-surface-blush/70 hover:text-berry"
      }`}
    >
      <span>{label}</span>
      {active && <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-berry" />}
    </Link>
  );
}
