"use client";

import { useEffect, useMemo, useState } from "react";
import { TASKS, getDoneTasks, saveDoneTasks, earnedPoints, getProfile, saveProfile, DEFAULT_PROFILE } from "@/lib/revita";
import type { EcoTask } from "@/lib/revita";

const FILTERS = [
  { key: "all", label: "All tasks" },
  { key: "scan", label: "🔍 Scan" },
  { key: "recycle", label: "♻️ Recycle" },
  { key: "grow", label: "🌱 Grow" },
  { key: "move", label: "🚲 Move" },
] as const;

type FilterKey = (typeof FILTERS)[number]["key"];

export default function TasksPage() {
  const [done, setDone] = useState<number[]>([]);
  const [filter, setFilter] = useState<FilterKey>("all");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setDone(getDoneTasks());
    setMounted(true);
  }, []);

  const visible = useMemo(
    () => (filter === "all" ? TASKS : TASKS.filter((t) => t.category === filter)),
    [filter]
  );
  const earned = earnedPoints(done);
  const total = TASKS.reduce((s, t) => s + t.points, 0);
  const pct = Math.round((earned / total) * 100);

  function toggle(task: EcoTask) {
    const next = done.includes(task.id) ? done.filter((id) => id !== task.id) : [...done, task.id];
    setDone(next);
    saveDoneTasks(next);

    // keep profile stats in sync
    const p = { ...DEFAULT_PROFILE, ...getProfile() };
    p.tasksDone = TASKS.filter((t) => next.includes(t.id)).length;
    p.points = Math.max(p.points, earnedPoints(next));
    saveProfile(p);
  }

  return (
    <>
      <section className="bg-gradient-to-b from-green-50 to-mint pb-10 pt-32">
        <div className="container-x text-center">
          <span className="section-tag">Eco missions</span>
          <h1 className="section-title">Today&apos;s Tasks 🌟</h1>
          <p className="mx-auto mt-3 max-w-xl text-[var(--muted)]">
            Complete missions, earn stars and help your class become the greenest in school!
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container-x">
          {/* Progress */}
          <div className="mx-auto mb-8 max-w-2xl rounded-[22px] border border-green-100 bg-white p-5 shadow-sm">
            <div className="mb-2 flex items-center justify-between text-sm font-bold text-green-800">
              <span>⭐ {earned} / {total} stars earned</span>
              <span>{pct}%</span>
            </div>
            <div
              className="h-4 overflow-hidden rounded-full bg-green-100"
              role="progressbar"
              aria-valuenow={pct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Eco progress"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-green-400 to-green-600 transition-all duration-500"
                style={{ width: `${mounted ? pct : 0}%` }}
              />
            </div>
          </div>

          {/* Filter tabs */}
          <div className="mb-6 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Task categories">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                role="tab"
                aria-selected={filter === f.key}
                onClick={() => setFilter(f.key)}
                className={`rounded-full px-4 py-2 text-sm font-extrabold transition-colors ${
                  filter === f.key
                    ? "bg-gradient-to-br from-green-500 to-green-700 text-white shadow"
                    : "border border-green-200 bg-white text-green-800 hover:bg-green-50"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Task list */}
          <ul className="mx-auto max-w-3xl space-y-4">
            {visible.map((task) => {
              const isDone = done.includes(task.id);
              return (
                <li
                  key={task.id}
                  className={`flex items-center gap-4 rounded-[22px] border p-5 transition-all ${
                    isDone
                      ? "border-green-300 bg-green-50"
                      : "border-green-100 bg-white shadow-[0_10px_34px_rgba(20,83,45,0.08)]"
                  }`}
                >
                  <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-3xl ${isDone ? "bg-green-200" : "bg-green-50"}`}>
                    {task.emoji}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className={`font-head text-lg font-bold ${isDone ? "text-green-700 line-through" : "text-green-900"}`}>
                      {task.title}
                    </h2>
                    <p className="text-sm text-[var(--muted)]">{task.desc}</p>
                  </div>
                  <span className="hidden shrink-0 rounded-full bg-amber-100 px-3 py-1 text-sm font-extrabold text-amber-700 sm:inline">
                    ⭐ {task.points}
                  </span>
                  <button
                    onClick={() => toggle(task)}
                    aria-pressed={isDone}
                    aria-label={isDone ? `Mark "${task.title}" as not done` : `Mark "${task.title}" as done`}
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[3px] text-lg transition-all ${
                      isDone
                        ? "border-green-600 bg-green-600 text-white"
                        : "border-green-300 bg-white text-transparent hover:border-green-500 hover:bg-green-50"
                    }`}
                  >
                    ✓
                  </button>
                </li>
              );
            })}
          </ul>

          {visible.length === 0 && (
            <p className="py-10 text-center font-bold text-[var(--muted)]">No tasks in this category yet!</p>
          )}
        </div>
      </section>
    </>
  );
}
