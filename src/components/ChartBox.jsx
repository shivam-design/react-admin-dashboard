export default function ChartBox({ title, data }) {
  const max = Math.max(...data);

  return (
    <div className="card chart-card">
      <div className="card-header-row">
        <h3>{title}</h3>
        <span className="badge">7 days</span>
      </div>
      <div className="chart-bars">
        {data.map((value, index) => (
          <div className="bar-group" key={index}>
            <div
              className="bar"
              style={{ height: `${(value / max) * 180}px` }}
              title={`${value}`}
            />
            <span>Day {index + 1}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
