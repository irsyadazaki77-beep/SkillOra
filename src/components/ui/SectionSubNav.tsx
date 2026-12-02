import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Briefcase,
  FileText,
  BrainCircuit,
  Mic,
  Compass,
  GraduationCap,
  Award,
  MessageSquare,
  Users,
  Calendar,
  BookOpen,
  Layers,
  Terminal,
  Zap,
  Trophy,
} from "lucide-react";
import { ROUTES } from "../../routes";

export interface SubNavItem {
  label: string;
  path: string;
  icon: React.ComponentType<{ className?: string }>;
  matchPaths?: string[];
  exact?: boolean;
}

export const CAREER_SUB_NAV: SubNavItem[] = [
  {
    label: "Bursa & Portofolio",
    path: ROUTES.career.jobs,
    icon: Briefcase,
    matchPaths: ["/karier", "/karier/portofolio", "/karier/kampus"],
    exact: true,
  },
  {
    label: "CV ATS Builder",
    path: ROUTES.career.cvBuilder,
    icon: FileText,
  },
  {
    label: "Simulasi TKD & STAR",
    path: ROUTES.career.simulation,
    icon: Compass,
  },
  {
    label: "Asesmen Adaptif",
    path: ROUTES.career.adaptive,
    icon: BrainCircuit,
  },
  {
    label: "Wawancara Suara AI",
    path: ROUTES.career.voiceInterview,
    icon: Mic,
  },
  {
    label: "Mentoring 1-on-1",
    path: ROUTES.career.mentoring,
    icon: GraduationCap,
  },
  {
    label: "Beasiswa",
    path: ROUTES.career.scholarship,
    icon: Award,
  },
];

export const COMMUNITY_SUB_NAV: SubNavItem[] = [
  {
    label: "Forum Diskusi",
    path: ROUTES.community.forum,
    icon: MessageSquare,
    exact: true,
  },
  {
    label: "Kolaborasi Tim",
    path: ROUTES.community.collaboration,
    icon: Users,
  },
  {
    label: "Event & Webinar",
    path: ROUTES.community.event,
    icon: Calendar,
  },
];

export const LEARNING_SUB_NAV: SubNavItem[] = [
  {
    label: "Katalog Kursus",
    path: ROUTES.learning.catalog,
    icon: BookOpen,
  },
  {
    label: "Ruang LMS Fokus",
    path: ROUTES.learning.lmsWorkspace,
    icon: Layers,
  },
  {
    label: "Lab Praktik",
    path: ROUTES.lab.root,
    icon: Terminal,
  },
  {
    label: "Latihan & Soal",
    path: ROUTES.learning.practice,
    icon: Zap,
  },
  {
    label: "Arena & Liga",
    path: ROUTES.arena.root,
    icon: Trophy,
  },
  {
    label: "Proyek & Sertifikat",
    path: ROUTES.learning.project,
    icon: Award,
  },
];

interface SectionSubNavProps {
  items: SubNavItem[];
  ariaLabel: string;
  className?: string;
}

export function SectionSubNav({ items, ariaLabel, className = "" }: SectionSubNavProps) {
  const location = useLocation();

  const checkActive = (item: SubNavItem) => {
    if (item.matchPaths && item.matchPaths.length > 0) {
      return item.matchPaths.includes(location.pathname);
    }
    if (item.exact) {
      return location.pathname === item.path;
    }
    return location.pathname === item.path || location.pathname.startsWith(`${item.path}/`);
  };

  return (
    <nav
      aria-label={ariaLabel}
      className={`flex items-center gap-1 overflow-x-auto border-b border-zinc-200/90 dark:border-zinc-800/90 hide-scrollbar print:hidden ${className}`}
    >
      {items.map((item) => {
        const Icon = item.icon;
        const active = checkActive(item);
        return (
          <Link
            key={item.path}
            to={item.path}
            aria-current={active ? "page" : undefined}
            className={`relative flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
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

export default SectionSubNav;
