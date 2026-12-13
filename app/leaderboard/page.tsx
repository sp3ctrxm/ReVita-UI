"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LEADERBOARD, getProfile, DEFAULT_PROFILE } from "@/lib/revita";
import type { LeaderRow } from "@/lib/revita";

const GRADES = ["1", "2", "3", "4"] as const;
const MEDALS = ["🥇", "🥈", "🥉", "4", "5"];

export default function LeaderboardPage() {
  const [grade, setGrade] = useState<string>("2");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setGrade(getProfile().klass || "2");
    setMounted(true);
  }, []);

  const rows: (LeaderRow & { me?: boolean })[] = [...(LEADERBOARD[grade] || [])];
  if (mounted) {
    const me = { ...DEFAULT_PROFILE, ...getProfile() };
    if (me.klass === grade) {
      rows.push({ name: me.name, avatar: me.avatar, score: me.points, lvl: "You", me: true } as LeaderRow & { me: boolean });
      rows.sort((a, b) => b.score - a.score);
    }
  }

  return (
    <>
      <section className="bg-gradient-to-b from-green-50 to-mint pb-10 pt-32">
        <div className="container-x text-center">
          <span className="section-tag">Friendly competition</span>
          <h1 className="section-title">🏆 Eco Leaderboard</h1>
          <p className="mx-auto mt-3 max-w-xl text-[var(--muted)]">
            See which grade and classmates are doing the most for our planet!
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container-x">
          <div className="mb-6 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter by grade">
            {GRADES.map((g) => (
              <button
                key={g}
                role="tab"
                aria-selected={grade === g}
                onClick={() => setGrade(g)}
                className={`rounded-full px-5 py-2 text-sm font-extrabold transition-colors ${
                  grade === g
                    ? "bg-gradient-to-br from-green-500 to-green-700 text-white shadow"
                    : "border border-green-200 bg-white text-green-800 hover:bg-green-50"
                }`}
              >
                Grade {g}
              </button>
            ))}
          </div>

          <div className="mx-auto max-w-3xl overflow-hidden rounded-[22px] border border-green-100 bg-white shadow-[0_10px_34px_rgba(20,83,45,0.1)]">
            <div className="grid grid-cols-[3rem_1fr_auto] items-center gap-3 border-b border-green-100 bg-green-50 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-green-800 sm:grid-cols-[3rem_1fr_auto_auto]">
              <span>Rank</span>
              <span>Eco Hero</span>
              <span className="text-right">Stars</span>
              <span className="hidden text-right sm:block">Class</span>
            </div>
            {rows.map((r, i) => (
              <div
                key={`${r.name}-${i}`}
                className={`grid grid-cols-[3rem_1fr_auto] items-center gap-3 border-b border-green-50 px-5 py-4 last:border-0 sm:grid-cols-[3rem_1fr_auto_auto] ${
                  (r as LeaderRow & { me?: boolean }).me ? "bg-green-100/60" : ""
                }`}
              >
                <span className="text-xl">{MEDALS[i] || i + 1}</span>
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-100 text-2xl">
                    {r.avatar}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate font-head font-bold text-green-900">
                      {r.name}
                      {(r as LeaderRow & { me?: boolean }).me ? " (you)" : ""}
                    </div>
                    <div className="text-xs font-bold text-[var(--muted)]">{r.lvl}</div>
                  </div>
                </div>
                <span className="text-right font-extrabold text-amber-600">⭐ {r.score}</span>
                <span className="hidden text-right text-sm font-bold text-[var(--muted)] sm:block">
                  Grade {grade}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center font-bold text-[var(--muted)]">
            💡 Complete tasks on the{" "}
            <Link href="/tasks" className="text-green-600 underline hover:text-green-700">
              Tasks page
            </Link>{" "}
            to climb the ranks!
          </p>
        </div>
      </section>
    </>
  );
}
