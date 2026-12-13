import Link from "next/link";
import FeatureCard from "@/components/FeatureCard";

const FEATURES = [
  { icon: "🎯", iconBg: "bg-green-100", title: "Daily eco missions", desc: "Simple tasks kids can really do — recycle, save energy, plant and protect nature." },
  { icon: "⭐", iconBg: "bg-amber-100", title: "Stars & levels", desc: "Earn stars for every completed task and level up from Explorer to Eco Legend." },
  { icon: "🏆", iconBg: "bg-sky-100", title: "Class leaderboard", desc: "Compete with other classes and grades — friendly competition makes green habits stick." },
  { icon: "🦊", iconBg: "bg-green-100", title: "Vita the Fox", desc: "Your mascot guides you, cheers you on and helps you learn why the planet needs you." },
  { icon: "📈", iconBg: "bg-green-100", title: "Progress tracking", desc: "Watch your eco score grow on your personal profile page." },
  { icon: "🤝", iconBg: "bg-amber-100", title: "Team spirit", desc: "Work together with classmates — every recycled bottle counts for the whole team." },
];

const STEPS = [
  { emoji: "📋", title: "Pick a task", desc: "Choose an eco mission from the Tasks page — sorting, saving, planting and more." },
  { emoji: "✅", title: "Do the mission", desc: "Complete the real-world action with your family or classmates." },
  { emoji: "🏅", title: "Earn stars", desc: "Mark it done, collect stars and climb the class leaderboard!" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-green-50 to-mint pb-24 pt-36">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="section-tag">For students in grades 1–4</span>
            <h1 className="font-head text-4xl font-extrabold leading-tight text-green-900 sm:text-5xl">
              Become an <span className="text-green-600">Eco Hero</span> with{" "}
              <span className="text-amber-500">ReVita!</span>
            </h1>
            <p className="mt-4 max-w-xl text-lg text-[var(--muted)]">
              Complete fun green tasks, earn stars, level up your eco skills and
              help your class win the leaderboard. Saving the planet is a team sport!
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link href="/tasks" className="btn btn-primary">🌟 Start tasks</Link>
              <Link href="/leaderboard" className="btn btn-ghost">🏆 See leaderboard</Link>
            </div>
            <div className="mt-6 flex flex-wrap gap-2 text-sm font-bold text-green-800">
              <span className="rounded-full bg-white px-3 py-1 shadow-sm">🎮 Gamified learning</span>
              <span className="rounded-full bg-white px-3 py-1 shadow-sm">🌍 Real-world actions</span>
              <span className="rounded-full bg-white px-3 py-1 shadow-sm">👥 Class teams</span>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[28px] border border-green-100 bg-white p-7 shadow-[0_20px_50px_rgba(20,83,45,0.15)]">
              <div className="flex items-start gap-4">
                <div className="text-5xl">🦊</div>
                <div>
                  <div className="font-head text-lg font-bold text-green-900">Vita the Fox</div>
                  <p className="text-sm text-[var(--muted)]">
                    &quot;Hi! I&apos;m Vita! Complete tasks, collect stars and let&apos;s make our school greener together!&quot;
                  </p>
                </div>
              </div>
              <div className="mt-5 space-y-2">
                <div className="flex items-center justify-between rounded-xl bg-green-50 px-4 py-2 text-sm font-bold text-green-800">
                  <span>♻️ Sort your recycling</span>
                  <span className="text-amber-500">+20 ⭐</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-green-50 px-4 py-2 text-sm font-bold text-green-800">
                  <span>🌱 Plant something green</span>
                  <span className="text-amber-500">+30 ⭐</span>
                </div>
              </div>
            </div>
            <div className="absolute -left-4 top-6 rounded-full bg-white px-4 py-2 text-sm font-bold text-green-800 shadow-lg">★ Level 3 Eco Hero</div>
            <div className="absolute -right-3 top-24 rounded-full bg-white px-4 py-2 text-sm font-bold text-green-800 shadow-lg">🏆 Class #1</div>
            <div className="absolute -bottom-4 left-8 rounded-full bg-white px-4 py-2 text-sm font-bold text-green-800 shadow-lg">♻️ 120 items recycled</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container-x">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="section-tag">Why ReVita</span>
            <h2 className="section-title">Learning ecology can be fun!</h2>
            <p className="mt-3 text-[var(--muted)]">
              ReVita turns everyday eco habits into exciting missions for young students.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <FeatureCard key={f.title} {...f} />
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-mint py-20">
        <div className="container-x">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="section-tag">Easy as 1-2-3</span>
            <h2 className="section-title">How ReVita works</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <article key={s.title} className="relative rounded-[22px] bg-white p-7 text-center shadow-[0_10px_34px_rgba(20,83,45,0.1)]">
                <div className="absolute -top-4 left-1/2 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full bg-amber-400 font-head text-lg font-extrabold text-amber-900 shadow">
                  {i + 1}
                </div>
                <div className="mt-4 text-4xl">{s.emoji}</div>
                <h3 className="mt-3 font-head text-xl font-bold text-green-900">{s.title}</h3>
                <p className="mt-2 text-sm text-[var(--muted)]">{s.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container-x">
          <div className="rounded-[32px] bg-gradient-to-br from-green-600 to-green-800 px-8 py-14 text-center text-white shadow-2xl">
            <h2 className="font-head text-3xl font-extrabold sm:text-4xl">Ready to save the planet, hero?</h2>
            <p className="mx-auto mt-4 max-w-xl text-green-100">
              Join thousands of students already completing eco missions every day. Your planet is counting on you!
            </p>
            <Link href="/tasks" className="btn btn-sun mt-7">🌟 Go to tasks</Link>
          </div>
        </div>
      </section>
    </>
  );
}
