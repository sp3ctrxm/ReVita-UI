// ============ ReVita — shared data & storage (simplified) ============

export interface EcoTask {
  id: number;
  emoji: string;
  title: string;
  desc: string;
  points: number;
  category: "scan" | "recycle" | "grow" | "move";
}

export interface Profile {
  name: string;
  klass: string;
  avatar: string;
  points: number;
  tasksDone: number;
  streak: number;
}

export interface LeaderRow {
  name: string;
  avatar: string;
  score: number;
  lvl: string;
}

export const TASKS: EcoTask[] = [
  { id: 1, emoji: "📄", title: "Scan paper trash", desc: "Identify and classify paper waste.", points: 25, category: "scan" },
  { id: 2, emoji: "🫙", title: "Scan glass items", desc: "Identify glass bottles and jars.", points: 25, category: "scan" },
  { id: 3, emoji: "🥫", title: "Scan metal cans", desc: "Identify metal waste like cans.", points: 25, category: "scan" },
  { id: 4, emoji: "🧴", title: "Scan plastic waste", desc: "Identify plastic items.", points: 25, category: "scan" },
  { id: 5, emoji: "📦", title: "Scan cardboard", desc: "Identify cardboard boxes.", points: 25, category: "scan" },
  { id: 6, emoji: "♻️", title: "Sort your recycling", desc: "Put paper, plastic and glass into the right bins at home.", points: 20, category: "recycle" },
  { id: 7, emoji: "🌱", title: "Plant something green", desc: "Plant a seed, a flower or help water the school garden.", points: 30, category: "grow" },
  { id: 8, emoji: "🚲", title: "Ride to school", desc: "Walk, bike or scooter to school instead of a car ride.", points: 25, category: "move" },
];

export const AVATARS = ["🦊", "🐼", "🐸", "🦁", "🐯", "🐨", "🦉", "🐢", "🐰", "🦄", "🐝", "🌟"];

export const LEADERBOARD: Record<string, LeaderRow[]> = {
  "1": [
    { name: "Mira S.", avatar: "🦊", score: 420, lvl: "Eco Legend 🌍" },
    { name: "Timur K.", avatar: "🐼", score: 380, lvl: "Eco Hero ⭐" },
    { name: "Aigerim T.", avatar: "🐸", score: 350, lvl: "Eco Explorer" },
    { name: "Daniyar B.", avatar: "🦁", score: 300, lvl: "Eco Explorer" },
    { name: "Saltanat N.", avatar: "🐰", score: 260, lvl: "Seedling 🌱" },
  ],
  "2": [
    { name: "Ayan M.", avatar: "🦄", score: 510, lvl: "Eco Legend 🌍" },
    { name: "Madina K.", avatar: "🐝", score: 470, lvl: "Eco Hero ⭐" },
    { name: "Yernar A.", avatar: "🐯", score: 430, lvl: "Eco Hero ⭐" },
    { name: "Zhanibek O.", avatar: "🐢", score: 390, lvl: "Eco Explorer" },
    { name: "Karlygash D.", avatar: "🦉", score: 330, lvl: "Eco Explorer" },
  ],
  "3": [
    { name: "Dana R.", avatar: "🌟", score: 580, lvl: "Eco Legend 🌍" },
    { name: "Arman V.", avatar: "🐨", score: 540, lvl: "Eco Legend 🌍" },
    { name: "Gaukhar P.", avatar: "🐼", score: 500, lvl: "Eco Hero ⭐" },
    { name: "Timur S.", avatar: "🦁", score: 460, lvl: "Eco Hero ⭐" },
    { name: "Nazerke B.", avatar: "🐰", score: 410, lvl: "Eco Explorer" },
  ],
  "4": [
    { name: "Sofiya L.", avatar: "🦊", score: 640, lvl: "Eco Legend 🌍" },
    { name: "Nurlan E.", avatar: "🐯", score: 600, lvl: "Eco Legend 🌍" },
    { name: "Aigerim K.", avatar: "🦉", score: 560, lvl: "Eco Hero ⭐" },
    { name: "Yerlan T.", avatar: "🐝", score: 520, lvl: "Eco Hero ⭐" },
    { name: "Kamila S.", avatar: "🦄", score: 470, lvl: "Eco Explorer" },
  ],
};

export const DEFAULT_PROFILE: Profile = {
  name: "Young Eco Hero",
  klass: "2",
  avatar: "🦊",
  points: 0,
  tasksDone: 0,
  streak: 0,
};

const PROFILE_KEY = "revita_profile";
const TASKS_KEY = "revita_tasks_done";

export function getProfile(): Profile {
  if (typeof window === "undefined") return DEFAULT_PROFILE;
  try {
    return { ...DEFAULT_PROFILE, ...JSON.parse(localStorage.getItem(PROFILE_KEY) || "{}") };
  } catch {
    return { ...DEFAULT_PROFILE };
  }
}

export function saveProfile(p: Profile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
}

export function getDoneTasks(): number[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(TASKS_KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveDoneTasks(ids: number[]) {
  localStorage.setItem(TASKS_KEY, JSON.stringify(ids));
}

export function earnedPoints(doneIds: number[]): number {
  return TASKS.filter((t) => doneIds.includes(t.id)).reduce((s, t) => s + t.points, 0);
}
