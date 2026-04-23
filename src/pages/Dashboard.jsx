import StatCard from '../components/StatCard';
import ChartBox from '../components/ChartBox';
import UserTable from '../components/UserTable';
import { revenueData, stats } from '../data/stats';
import { users } from '../data/users';

export default function Dashboard() {
  return (
    <section>
      <div className="section-heading">
        <div>
          <h1>Dashboard Overview</h1>
          <p>Monitor your business metrics and user activity.</p>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((item) => (
          <StatCard key={item.title} {...item} />
        ))}
      </div>

      <div className="grid-two-columns">
        <ChartBox title="Revenue Trend" data={revenueData} />
        <div className="card activity-card">
          <div className="card-header-row">
            <h3>Recent Activity</h3>
            <span className="badge">Live</span>
          </div>
          <ul className="activity-list">
            <li>12 new orders were created today.</li>
            <li>3 account permissions were updated.</li>
            <li>Monthly revenue target is 82% complete.</li>
            <li>Support team resolved 18 tickets.</li>
          </ul>
        </div>
      </div>

      <UserTable users={users.slice(0, 5)} />
    </section>
  );
}
