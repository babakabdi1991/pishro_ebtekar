import Chart from "./components/chart/Chart";
import "./App.css";
import { useGetApi } from "./_common/hooks/useGetApi";

function App() {
  const { chartData, loading, error } = useGetApi("/data.json");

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
