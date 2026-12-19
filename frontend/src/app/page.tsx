import { NAV_ITEMS } from "@/components/layout/nav-items";
import { AppShell } from "@/components/layout/app-shell";
import { SystemStatus } from "@/components/system-status";

export default function DashboardPage() {
  const upcoming = NAV_ITEMS.filter((item) => !item.available);

  return (
    <AppShell>
      <header className="max-w-2xl">
        <h1 className="font-display text-5xl leading-[1.05] tracking-tight md:text-6xl">Campaign studio</h1>
        <p className="mt-5 max-w-prose text-lg leading-relaxed text-graphite">
          Plan campaigns, create content and approve every piece in one place. Brand setup comes first, and it is
          the next thing we build.
        </p>
      </header>

      <div className="mt-14 grid gap-14 xl:grid-cols-2">
        <SystemStatus />

        <section aria-labelledby="workspace-heading">
          <h2 id="workspace-heading" className="border-b border-rule pb-3 font-display text-2xl">
            Workspace
          </h2>
          <ul className="divide-y divide-rule">
            {upcoming.map(({ label, description, icon: Icon }) => (
              <li key={label} className="flex gap-4 py-4">
                <Icon size={18} aria-hidden className="mt-0.5 text-graphite" />
                <div>
                  <p className="font-medium">
                    {label}
                    <span className="ml-3 text-sm font-normal text-graphite">Not built yet</span>
                  </p>
                  <p className="text-sm text-graphite">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </AppShell>
  );
}
