import ChartBox from '../components/ChartBox';
import { analyticsCards, revenueData } from '../data/stats';

export default function Analytics() {
  return (
    <section>
      <div className="section-heading">
        <div>
          <h1>Analytics</h1>
          <p>Review engagement, traffic, and conversion insights.</p>
        </div>
      </div>

      <div className="stats-grid">
        {analyticsCards.map((card) => (
          <div className="card stat-card" key={card.label}>
            <span className="stat-title">{card.label}</span>
            <h3>{card.value}</h3>
            <p>{card.note}</p>
          </div>
        ))}
      </div>

      <ChartBox title="Traffic Performance" data={revenueData.map((item) => item - 10)} />
    </section>
  );
}
