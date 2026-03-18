export default function WeatherCard({ title, value }) {
  return (
    <div className="bg-gradient-to-br from-white/5 to-white/10 border border-white/10 p-5 rounded-2xl shadow-lg hover:scale-105 transition">
      <p className="text-gray-400 text-sm">{title}</p>
      <h2 className="text-3xl font-bold mt-2">{value}</h2>
    </div>
  );
}