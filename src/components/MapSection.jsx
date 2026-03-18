import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

function ChangeView({ lat, lon }) {
  const map = useMap();
  map.setView([lat, lon], 6);
  return null;
}

export default function MapSection({ lat, lon }) {
  const position = lat && lon ? [lat, lon] : [19.076, 72.8777];

  return (
    <div className="bg-gradient-to-br from-white/5 to-white/10 border border-white/10 p-6 rounded-2xl shadow-lg h-[350px]">
      <h2 className="text-lg text-blue-400 mb-4">Location 🌍</h2>

      <MapContainer center={position} zoom={5} className="h-full rounded-xl">
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {lat && lon && <ChangeView lat={lat} lon={lon} />}
        <Marker position={position}>
          <Popup>Selected Location</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}