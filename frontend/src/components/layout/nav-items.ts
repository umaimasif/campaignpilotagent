import {
  CalendarDays,
  CheckCheck,
  Fingerprint,
  LayoutGrid,
  Megaphone,
  PenLine,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  label: string;
  description: string;
  href: string;
  icon: LucideIcon;
  /** false = page does not exist yet (built in a later milestone) */
  available: boolean;
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", description: "Your studio at a glance", href: "/", icon: LayoutGrid, available: true },
  { label: "Brand", description: "Voice, style and audience of your label", href: "/brand", icon: Fingerprint, available: false },
  { label: "Campaigns", description: "Plan goals, strategy and timing", href: "/campaigns", icon: Megaphone, available: false },
  { label: "Content", description: "Posts and copy for each platform", href: "/content", icon: PenLine, available: false },
  { label: "Calendar", description: "Every launch and post in one view", href: "/calendar", icon: CalendarDays, available: false },
  { label: "Approvals", description: "Review work before it goes live", href: "/approvals", icon: CheckCheck, available: false },
];
