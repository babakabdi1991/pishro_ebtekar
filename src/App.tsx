import { useState, useEffect } from "react";
import Chart from "./components/chart/Chart";
import "./App.css";

interface ChartData {
  title: string;
  data: [number, number | number[]][];
}

function App() {
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetch("/data.json");
        if (!response.ok) {
          throw new Error("Failed to load data");
        }
        const data = await response.json();
        setChartData(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return <div>Loading charts...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="App">
      <h1>Chart Dashboard</h1>
      {chartData.map((chart, index) => (
        <Chart key={index} chartData={chart} />
      ))}
    </div>
  );
}

export default App;
