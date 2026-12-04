import { Link } from "@tanstack/react-router";
import { Calculator, House, Leaf, Package, User } from "lucide-react";

const items = [
  { to: "/", label: "Beranda", Icon: House },
  { to: "/pesanan", label: "Pesanan", Icon: Package },
  { to: "/jejak", label: "Jejak", Icon: Leaf },
  { to: "/akun", label: "Akun", Icon: User },
] as const;

function NavItem({ to, label, Icon }: (typeof items)[number]) {
  return (
    <Link
      to={to}
      activeOptions={{ exact: true }}
      className="flex min-h-11 min-w-11 flex-col items-center justify-center rounded-full px-2 text-label text-white/80 data-[status=active]:text-lime"
    >
      <Icon className="size-5" strokeWidth={2} aria-hidden />
      <span>{label}</span>
    </Link>
  );
}

export function BottomNav() {
  return (
    <nav aria-label="Navigasi utama" className="fixed inset-x-0 bottom-4 z-40 mx-auto w-[calc(100%-32px)] max-w-[358px]">
      <div className="grid h-16 grid-cols-5 items-center rounded-full bg-ink px-2 shadow-card">
        <NavItem {...items[0]} />
        <NavItem {...items[1]} />
        <div className="flex justify-center">
          <Link
            to="/hitung"
            className="-mt-8 flex size-16 flex-col items-center justify-center rounded-full border-2 border-ink bg-lime text-label font-extrabold text-ink shadow-card transition-transform duration-150 active:scale-[0.97]"
          >
            <Calculator className="size-5" strokeWidth={2} aria-hidden />
            Hitung
          </Link>
        </div>
        <NavItem {...items[2]} />
        <NavItem {...items[3]} />
      </div>
    </nav>
  );
}
