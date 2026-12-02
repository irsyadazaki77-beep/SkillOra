import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Briefcase,
  FileText,
  Brain,
  Mic,
  Building2,
  Users,
  GraduationCap,
  MessageSquare,
  Calendar,
  HeartHandshake,
} from "lucide-react";
import { ROUTES } from "../routes";

export interface SubNavItem {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  matchPaths?: string[];
}

export const CAREER_HUB_NAV: SubNavItem[] = [
  {
    to: ROUTES.career.jobs,
    label: "Bursa Kerja",
    icon: Briefcase,
    matchPaths: [ROUTES.career.jobs, ROUTES.career.portfolio, ROUTES.career.campus],
  },
  { to: ROUTES.career.cvBuilder, label: "CV ATS", icon: FileText },
  { to: ROUTES.career.simulation, label: "Simulasi TKD & STAR", icon: Building2 },
  { to: ROUTES.career.adaptive, label: "Asesmen Adaptif", icon: Brain },
  { to: ROUTES.career.voiceInterview, label: "Wawancara Suara", icon: Mic },
  { to: ROUTES.career.mentoring, label: "Mentoring 1-on-1", icon: HeartHandshake },
  { to: ROUTES.career.scholarship, label: "Beasiswa", icon: GraduationCap },
];

export const COMMUNITY_HUB_NAV: SubNavItem[] = [
  { to: ROUTES.community.forum, label: "Forum Diskusi", icon: MessageSquare },
  { to: ROUTES.community.collaboration, label: "Kolaborasi Tim", icon: Users },
  { to: ROUTES.community.event, label: "Event & Webinar", icon: Calendar },
];

interface SectionSubNavProps {
  items: SubNavItem[];
  ariaLabel: string;
}

export function SectionSubNav({ items, ariaLabel }: SectionSubNavProps) {
  const location = useLocation();

  const isItemActive = (item: SubNavItem) => {
    if (item.matchPaths) {
      return item.matchPaths.includes(location.pathname);
    }
    return location.pathname === item.to;
  };

  return (
    <nav
      aria-label={ariaLabel}
      className="flex items-center gap-1 overflow-x-auto border-b border-zinc-200/80 dark:border-zinc-800/80 -mt-1 hide-scrollbar"
    >
      {items.map((item) => {
        const Icon = item.icon;
        const active = isItemActive(item);
        return (
          <Link
            key={item.to}
            to={item.to}
            aria-current={active ? "page" : undefined}
            className={`relative px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
              active
                ? "text-zinc-950 dark:text-zinc-50 font-semibold"
                : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
            }`}
          >
            <Icon
              className={`w-3.5 h-3.5 shrink-0 ${
                active ? "text-emerald-600 dark:text-emerald-400" : "text-zinc-400 dark:text-zinc-500"
              }`}
            />
            <span>{item.label}</span>
            {active && (
              <span className="absolute inset-x-0 bottom-0 h-0.5 bg-emerald-600 dark:bg-emerald-500 rounded-full" />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
