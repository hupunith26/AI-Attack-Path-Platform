import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { PathRisk } from "../services/api";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

const RiskChart = ({ data }: { data: PathRisk[] }) => {
  if (!data || data.length === 0) return null;

  const chartData = {
    labels: data.map((p) => p.path_id),
    datasets: [
      {
        label: "Risk Score",
        data: data.map((p) => p.risk_score),
        backgroundColor: "#38bdf8",
        borderRadius: 6,
      },
    ],
  };

  return (
    <>
      <h2>Attack Path Risk Comparison</h2>
      <Bar data={chartData} />
    </>
  );
};

export default RiskChart;
