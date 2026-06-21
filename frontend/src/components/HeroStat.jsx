export function HeroStat({ stat }) {
  return (
    <div className="stat-card">
      <strong>{stat.value}</strong>
      <span>{stat.label}</span>
    </div>
  );
}
