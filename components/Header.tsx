"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getProfile } from "@/lib/revita";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/tasks", label: "Tasks" },
  { href: "/leaderboard", label: "Grades" },
  { href: "/profile", label: "Profile" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [avatar, setAvatar] = useState("🦊");

  useEffect(() => {
    setAvatar(getProfile().avatar);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b-[3px] border-green-100 bg-white/90 backdrop-blur-md">
      <div className="container-x flex h-[74px] items-center gap-5">
        <Link href="/" className="flex items-center gap-2 font-head text-2xl font-extrabold text-green-800">
          <span className="text-2xl">🌱</span>
          <span>
            Re<span className="text-green-500">Vita</span>
          </span>
        </Link>

        <nav
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-[74px] flex-col gap-1 border-b-[3px] border-green-100 bg-white p-4 shadow-lg md:static md:flex md:flex-row md:border-0 md:bg-transparent md:p-0 md:shadow-none`} aria-label="Main navigation"
        >
          {NAV_ITEMS.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-full px-4 py-2 text-sm font-extrabold transition-colors ${
                  active
                    ? "bg-gradient-to-br from-green-500 to-green-700 text-white"
                    : "text-[var(--muted)] hover:bg-green-50 hover:text-green-700"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <Link
            href="/profile"
            className="flex h-[42px] w-[42px] items-center justify-center rounded-full border-[3px] border-white bg-gradient-to-br from-green-300 to-green-500 text-xl shadow-md"
            title="My profile"
            aria-label="My profile"
          >
            {avatar}
          </Link>
          <button
            className="text-2xl text-green-800 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}
