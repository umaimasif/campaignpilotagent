import Link from "next/link";

import { NAV_ITEMS } from "@/components/layout/nav-items";
import { cn } from "@/lib/utils";

/** Sidebar on desktop, scrollable top bar on mobile. */
export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen md:grid md:grid-cols-[15rem_1fr]">
      <aside className="bg-ink text-paper md:sticky md:top-0 md:h-screen">
        <div className="px-6 pt-6 pb-4 md:pt-8 md:pb-10">
          <Link href="/" className="font-display text-2xl italic tracking-tight">
            CampaignPilot
          </Link>
        </div>

        <nav aria-label="Main" className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col md:overflow-visible md:pb-0">
          {NAV_ITEMS.map(({ label, href, icon: Icon, available }, index) => {
            const active = index === 0; // only the dashboard exists in Milestone 1
            const base = "flex items-center gap-3 whitespace-nowrap rounded-sm px-3 py-2 text-sm";
            if (!available) {
              return (
                <span key={href} aria-disabled="true" className={cn(base, "cursor-not-allowed text-paper/40")}>
                  <Icon size={16} aria-hidden />
                  {label}
                </span>
              );
            }
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(base, "border-l-2 transition-colors focus-visible:outline-2 focus-visible:outline-paper", active ? "border-accent-light bg-paper/10" : "border-transparent hover:bg-paper/5")}
              >
                <Icon size={16} aria-hidden />
                {label}
              </Link>
            );
          })}
        </nav>
      </aside>

      <main className="px-6 py-10 md:px-14 md:py-14">{children}</main>
    </div>
  );
}
