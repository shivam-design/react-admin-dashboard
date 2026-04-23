export default function StatCard({ title, value, change, description }) {
  return (
    <div className="card stat-card">
      <div className="stat-title-row">
        <span className="stat-title">{title}</span>
        <span className="stat-change">{change}</span>
      </div>
      <h3>{value}</h3>
      <p>{description}</p>
    </div>
  );
}
