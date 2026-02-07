import KPICard from "./components/KPICard";
import Charts from "./components/Charts";
import { stats, chartData } from "./data/analyticsData";

function App() {
  return (
    <div style={{ padding: 40 }}>
      <h1>Analytics Dashboard</h1>

      <div style={{ display: "flex", gap: 20 }}>
        {stats.map((item, i) => (
          <KPICard key={i} title={item.title} value={item.value} />
        ))}
      </div>

      <h2>User Growth</h2>
      <Charts data={chartData} />
    </div>
  );
}

export default App;