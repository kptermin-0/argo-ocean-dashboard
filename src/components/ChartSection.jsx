import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function ChartSection({ forecast }) {
  if (!forecast || !forecast.list) {
    return <div className="p-6 bg-white/5 rounded-2xl">Loading chart...</div>;
  }

  const data = forecast.list.slice(0, 6).map((item) => ({
    time: item.dt_txt.split(" ")[1].slice(0, 5),
    wind: item.wind.speed,
  }));

  return (
    <div className="bg-gradient-to-br from-white/5 to-white/10 border border-white/10 p-6 rounded-2xl shadow-lg">
      <h2 className="text-lg text-blue-400 mb-4">Wind Forecast 📊</h2>

      <LineChart width={400} height={250} data={data}>
        <CartesianGrid stroke="#444" />
        <XAxis dataKey="time" stroke="#aaa" />
        <YAxis stroke="#aaa" />
        <Tooltip />
        <Line type="monotone" dataKey="wind" stroke="#3b82f6" strokeWidth={2} />
      </LineChart>
    </div>
  );
}