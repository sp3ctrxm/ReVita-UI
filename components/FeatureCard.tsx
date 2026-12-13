interface FeatureCardProps {
  icon: string;
  iconBg: string;
  title: string;
  desc: string;
}

export default function FeatureCard({ icon, iconBg, title, desc }: FeatureCardProps) {
  return (
    <article className="rounded-[22px] border border-green-100 bg-white p-6 shadow-[0_10px_34px_rgba(20,83,45,0.08)] transition-transform duration-200 hover:-translate-y-1">
      <div className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${iconBg}`}>
        {icon}
      </div>
      <h3 className="mb-2 font-head text-lg font-bold text-green-900">{title}</h3>
      <p className="text-sm text-[var(--muted)]">{desc}</p>
    </article>
  );
}
