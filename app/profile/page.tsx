"use client";

import { useEffect, useState } from "react";
import { AVATARS, DEFAULT_PROFILE, TASKS, earnedPoints, getDoneTasks, getProfile, saveProfile } from "@/lib/revita";
import type { Profile } from "@/lib/revita";

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile>(DEFAULT_PROFILE);
  const [name, setName] = useState("");
  const [klass, setKlass] = useState("2");
  const [avatar, setAvatar] = useState("🦊");
  const [saved, setSaved] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const p = getProfile();
    setProfile(p);
    setName(p.name);
    setKlass(p.klass);
    setAvatar(p.avatar);
    setMounted(true);
  }, []);

  const done = mounted ? getDoneTasks() : [];
  const tasksDone = TASKS.filter((t) => done.includes(t.id)).length;
  const stars = Math.max(profile.points, earnedPoints(done));

  function handleSave() {
    const next: Profile = {
      ...profile,
      name: name.trim() || profile.name,
      klass,
      avatar,
      tasksDone,
      points: stars,
    };
    saveProfile(next);
    setProfile(next);
    setSaved(true);
    setTimeout(() => setSaved(false), 1600);
  }

  return (
    <>
      <section className="bg-gradient-to-b from-green-50 to-mint pb-10 pt-32">
        <div className="container-x text-center">
          <span className="section-tag">My eco hero</span>
          <h1 className="section-title">Profile</h1>
          <p className="mx-auto mt-3 max-w-xl text-[var(--muted)]">
            Customize your hero and watch your eco stats grow!
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container-x max-w-3xl">
          <div className="overflow-hidden rounded-[28px] border border-green-100 bg-white shadow-[0_20px_50px_rgba(20,83,45,0.12)]">
            <div className="h-28 bg-gradient-to-r from-green-500 via-green-400 to-amber-300" />
            <div className="px-7 pb-8">
              <div className="-mt-10 flex items-end gap-5">
                <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-green-300 to-green-500 text-5xl shadow-lg">
                  {avatar}
                </div>
                <div className="pb-1">
                  <h2 className="font-head text-2xl font-extrabold text-green-900">{profile.name}</h2>
                  <p className="text-sm font-bold text-[var(--muted)]">Grade {profile.klass} · Class eco team</p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                {[
                  { num: String(tasksDone), lbl: "Tasks done" },
                  { num: `⭐ ${stars}`, lbl: "Stars" },
                  { num: String(profile.streak), lbl: "Day streak 🔥" },
                ].map((s) => (
                  <div key={s.lbl} className="rounded-2xl bg-green-50 px-4 py-4 text-center">
                    <div className="font-head text-2xl font-extrabold text-green-800">{s.num}</div>
                    <div className="text-xs font-bold text-[var(--muted)]">{s.lbl}</div>
                  </div>
                ))}
              </div>

              <form
                className="mt-8 border-t border-green-100 pt-7"
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSave();
                }}
              >
                <h3 className="mb-4 font-head text-lg font-bold text-green-900">✏️ Edit profile</h3>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="pName" className="mb-1 block text-sm font-extrabold text-green-800">
                      Hero name
                    </label>
                    <input
                      id="pName"
                      type="text"
                      maxLength={30}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border-2 border-green-200 bg-white px-4 py-2.5 font-bold text-green-900 outline-none transition-colors focus:border-green-500 focus:ring-2 focus:ring-green-200"
                    />
                  </div>
                  <div>
                    <label htmlFor="pKlass" className="mb-1 block text-sm font-extrabold text-green-800">
                      Grade
                    </label>
                    <select
                      id="pKlass"
                      value={klass}
                      onChange={(e) => setKlass(e.target.value)}
                      className="w-full rounded-xl border-2 border-green-200 bg-white px-4 py-2.5 font-bold text-green-900 outline-none transition-colors focus:border-green-500 focus:ring-2 focus:ring-green-200"
                    >
                      {["1", "2", "3", "4"].map((g) => (
                        <option key={g} value={g}>Grade {g}</option>
                      ))}
                    </select>
                  </div>
                  <fieldset className="sm:col-span-2">
                    <legend className="mb-2 text-sm font-extrabold text-green-800">Choose your avatar</legend>
                    <div className="grid grid-cols-6 gap-2 sm:grid-cols-12">
                      {AVATARS.map((a) => (
                        <button
                          key={a}
                          type="button"
                          onClick={() => setAvatar(a)}
                          aria-pressed={avatar === a}
                          aria-label={`Avatar ${a}`}
                          className={`flex h-12 w-12 items-center justify-center rounded-xl border-2 text-2xl transition-all ${
                            avatar === a
                              ? "border-green-600 bg-green-100 scale-110"
                              : "border-green-100 bg-white hover:border-green-300"
                          }`}
                        >
                          {a}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                </div>
                <button type="submit" className="btn btn-primary mt-6">
                  {saved ? "✓ Saved!" : "Save changes"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
