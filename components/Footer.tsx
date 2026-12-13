import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-10 bg-green-900 text-green-100">
      <div className="container-x grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2 font-head text-xl font-extrabold text-white">
            <span className="text-2xl">🌱</span>
            <span>
              Re<span className="text-green-400">Vita</span>
            </span>
          </Link>
          <p className="mt-3 text-sm text-green-200">
            Eco hero academy for students in grades 1–4. Learn, play and protect our planet together.
          </p>
        </div>
        <nav aria-label="Footer pages">
          <h4 className="mb-3 font-head font-bold text-white">Pages</h4>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-white" href="/">Home</Link></li>
            <li><Link className="hover:text-white" href="/tasks">Tasks</Link></li>
            <li><Link className="hover:text-white" href="/leaderboard">Grades</Link></li>
          </ul>
        </nav>
        <nav aria-label="Footer account">
          <h4 className="mb-3 font-head font-bold text-white">Account</h4>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-white" href="/profile">Profile</Link></li>
            <li><Link className="hover:text-white" href="/contact">Contact</Link></li>
          </ul>
        </nav>
        <nav aria-label="Footer teachers">
          <h4 className="mb-3 font-head font-bold text-white">For teachers</h4>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-white" href="/contact">Join as a class</Link></li>
            <li><Link className="hover:text-white" href="/contact">Methodology</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-green-800">
        <div className="container-x py-5 text-center text-sm text-green-300">
          © 2026 ReVita · Made with 🌱 for grades 1–4
        </div>
      </div>
    </footer>
  );
}
