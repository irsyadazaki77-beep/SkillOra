import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  Zap,
  Bot,
  Flame,
  Gem,
  ArrowUpRight,
  Search,
  X,
} from "lucide-react";
import { features, featureGroups, FeatureGroupId } from "../data/jelajahiMenu";
import { Profile } from "../types";

interface JelajahiViewProps {
  profile: Profile;
  onNavigate: (tab: any) => void;
  onOpenFlashChallenge: () => void;
  onOpenMentorChat: () => void;
}

export function JelajahiView({
  profile,
  onNavigate,
  onOpenFlashChallenge,
  onOpenMentorChat,
}: JelajahiViewProps) {
  const [selectedGroup, setSelectedGroup] = useState<"semua" | FeatureGroupId>("semua");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredGroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return featureGroups
      .filter((g) => selectedGroup === "semua" || g.id === selectedGroup)
      .map((group) => {
        const items = features.filter((item) => {
          if (item.group !== group.id) return false;
          if (!q) return true;
          return (
            item.title.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q) ||
            item.kicker.toLowerCase().includes(q)
          );
        });
        return { ...group, items };
      })
      .filter((g) => g.items.length > 0);
  }, [selectedGroup, searchQuery]);

  return (
    <div className="w-full space-y-6 pb-8">
      {/* Clean Editorial Header */}
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-zinc-200/80 dark:border-zinc-800/80 pb-5">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
            Peta fitur &amp; panduan arah
          </p>
          <h1 className="text-2xl sm:text-[28px] font-display font-bold text-zinc-950 dark:text-white tracking-tight text-balance">
            Semua Alat Belajar hingga Karier dalam 4 Tahap
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Bingung mulai dari mana? Telusuri seluruh halaman Skillora yang sudah dikelompokkan sesuai urutan perjalanan belajar hingga melamar kerja.
          </p>
        </div>

        {/* Compact Status Summary */}
        <div className="flex items-center gap-4 px-4 py-2.5 rounded-xl bg-white dark:bg-[#111114] border border-zinc-200/90 dark:border-zinc-800/90 shrink-0 self-start lg:self-auto">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-amber-500 shrink-0" />
            <div>
              <span className="block text-[11px] text-zinc-500 dark:text-zinc-400">Streak</span>
              <span className="text-xs font-semibold font-mono text-zinc-950 dark:text-white tabular-nums">
                {profile.streak || 0} hari
              </span>
            </div>
          </div>

          <div className="w-px h-7 bg-zinc-200 dark:bg-zinc-800" />

          <div className="flex items-center gap-2">
            <Gem className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <div>
              <span className="block text-[11px] text-zinc-500 dark:text-zinc-400">Gems</span>
              <span className="text-xs font-semibold font-mono text-zinc-950 dark:text-white tabular-nums">
                {profile.gems || 0}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Quick Actions Strip */}
      <div className="bg-white dark:bg-[#111114] border border-zinc-200/90 dark:border-zinc-800/90 rounded-xl overflow-hidden grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-zinc-200/80 dark:divide-zinc-800/80">
        <button
          type="button"
          onClick={onOpenFlashChallenge}
          className="group text-left p-5 hover:bg-zinc-50/70 dark:hover:bg-zinc-900/50 transition-colors cursor-pointer flex items-start justify-between gap-4"
        >
          <div className="space-y-1 min-w-0">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-600 dark:text-amber-400">
              <Zap className="w-3.5 h-3.5" />
              Pemanasan 1 menit
            </span>
            <h2 className="text-sm sm:text-base font-display font-semibold text-zinc-950 dark:text-white">
              Tantangan Kuis Kilat
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Jawab 1 pertanyaan cepat untuk melatih fokus sekaligus menambah koin Gems.
            </p>
          </div>
          <ArrowRight className="w-4 h-4 text-zinc-300 dark:text-zinc-700 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors shrink-0 mt-1" />
        </button>

        <button
          type="button"
          onClick={onOpenMentorChat}
          className="group text-left p-5 hover:bg-zinc-50/70 dark:hover:bg-zinc-900/50 transition-colors cursor-pointer flex items-start justify-between gap-4"
        >
          <div className="space-y-1 min-w-0">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              <Bot className="w-3.5 h-3.5" />
              Panduan interaktif
            </span>
            <h2 className="text-sm sm:text-base font-display font-semibold text-zinc-950 dark:text-white">
              Tanya Asisten Belajar AI
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Tanyakan materi yang belum dipahami, debugging kode, atau langkah karier kapan saja.
            </p>
          </div>
          <ArrowRight className="w-4 h-4 text-zinc-300 dark:text-zinc-700 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors shrink-0 mt-1" />
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="inline-flex items-center p-1 bg-zinc-100/90 dark:bg-zinc-900 rounded-lg border border-zinc-200/80 dark:border-zinc-800 overflow-x-auto max-w-full hide-scrollbar">
          {[
            { id: "semua" as const, label: "Semua" },
            { id: "belajar" as const, label: "1. Belajar" },
            { id: "karier" as const, label: "2. Karier" },
            { id: "komunitas" as const, label: "3. Komunitas" },
            { id: "akun" as const, label: "4. Akun & Bantuan" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedGroup(tab.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                selectedGroup === tab.id
                  ? "bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white font-semibold shadow-2xs"
                  : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari fitur (misal: CV, BUMN, Lab)..."
            aria-label="Cari fitur di Skillora"
            className="w-full h-9 pl-8 pr-8 rounded-lg bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800 focus:border-emerald-600 dark:focus:border-emerald-500 text-xs text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 outline-none transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Bersihkan pencarian"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Grouped Feature Sections */}
      {filteredGroups.length === 0 ? (
        <div className="bg-white dark:bg-[#111114] border border-zinc-200/90 dark:border-zinc-800/90 rounded-xl p-10 text-center space-y-2">
          <p className="text-sm font-semibold text-zinc-950 dark:text-white">
            Fitur tidak ditemukan
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Coba kata kunci lain atau tampilkan semua tahap.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedGroup("semua");
            }}
            className="mt-2 px-3.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900 cursor-pointer"
          >
            Tampilkan semua fitur
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {filteredGroups.map((group) => (
            <section key={group.id} className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-1">
                <div>
                  <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    {group.step}
                  </p>
                  <h2 className="font-display text-base sm:text-lg font-semibold text-zinc-950 dark:text-white">
                    {group.title}
                  </h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {group.subtitle}
                  </p>
                </div>
                <span className="text-xs font-mono text-zinc-400 tabular-nums shrink-0">
                  {group.items.length} menu
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => onNavigate(item.id)}
                      className="group text-left flex flex-col justify-between p-4 sm:p-5 rounded-xl bg-white dark:bg-[#111114] border border-zinc-200/90 dark:border-zinc-800/90 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors cursor-pointer h-full"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                          <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-400">
                            <Icon className="w-3.5 h-3.5 shrink-0" />
                            <span>{item.kicker}</span>
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-zinc-300 dark:text-zinc-700 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors shrink-0" />
                        </div>

                        <div className="space-y-1">
                          <h3 className="text-sm font-display font-semibold text-zinc-950 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                            {item.title}
                          </h3>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs font-medium text-zinc-700 dark:text-zinc-300 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                        <span>{item.actionLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

export default JelajahiView;
