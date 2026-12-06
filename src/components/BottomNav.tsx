"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Package, Plus, FileText, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { href: "/", label: "Inicio", icon: Home },
  { href: "/catalogo", label: "Catálogo", icon: Package },
  { href: "/cotizaciones/nueva", label: "Cotizar", icon: Plus, primary: true },
  { href: "/cotizaciones", label: "Cotizaciones", icon: FileText },
  { href: "/clientes", label: "Clientes", icon: Users },
];

export function BottomNav() {
  const pathname = usePathname();

  // El constructor de cotizaciones tiene su propia barra inferior
  if (
    pathname === "/cotizaciones/nueva" ||
    /^\/cotizaciones\/\d+\/editar/.test(pathname)
  ) {
    return null;
  }

  return (
    <nav
      className="no-print fixed inset-x-0 bottom-0 z-40 mx-auto w-full max-w-lg border-t border-slate-200/80 bg-white/90 backdrop-blur-xl safe-bottom"
      aria-label="Navegación principal"
    >
      <ul className="grid grid-cols-5 items-end px-1 pt-1.5 pb-1.5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active =
            tab.href === "/"
              ? pathname === "/"
              : pathname === tab.href ||
                (pathname.startsWith(tab.href + "/") &&
                  tab.href !== "/cotizaciones/nueva");
          if (tab.primary) {
            return (
              <li key={tab.href} className="flex flex-col items-center">
                <Link
                  href={tab.href}
                  className="press -mt-6 flex h-14 w-14 items-center justify-center rounded-full bg-ios-blue text-white shadow-lg shadow-blue-500/30"
                  aria-label="Nueva cotización"
                >
                  <Icon className="h-7 w-7" strokeWidth={2.5} />
                </Link>
                <span className="mt-1 text-[10px] font-medium text-ios-blue">
                  {tab.label}
                </span>
              </li>
            );
          }
          return (
            <li key={tab.href}>
              <Link
                href={tab.href}
                className={cn(
                  "flex flex-col items-center gap-0.5 rounded-xl py-1 text-[10px] font-medium",
                  active ? "text-ios-blue" : "text-slate-500",
                )}
              >
                <Icon
                  className="h-6 w-6"
                  strokeWidth={active ? 2.4 : 1.9}
                />
                <span>{tab.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
