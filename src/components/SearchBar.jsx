import { useState } from "react";
import { fetchCitySuggestions } from "../services/api";

export default function SearchBar({ setCity }) {
  const [input, setInput] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const handleChange = async (e) => {
    const value = e.target.value;
    setInput(value);

    if (value.length > 2) {
      try {
        const data = await fetchCitySuggestions(value);
        setSuggestions(data);
      } catch {
        setSuggestions([]);
      }
    } else {
      setSuggestions([]);
    }
  };

  const handleSelect = (city) => {
    setCity(city.name);
    setInput(city.name);
    setSuggestions([]);
  };

  return (
    <div className="relative">
      <input
        type="text"
        placeholder="Search coastal city..."
        value={input}
        onChange={handleChange}
        className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {suggestions.length > 0 && (
        <div className="absolute w-full mt-2 bg-gray-900/90 border border-white/10 rounded-xl">
          {suggestions.map((city, i) => (
            <div
              key={i}
              onClick={() => handleSelect(city)}
              className="p-3 hover:bg-white/10 cursor-pointer"
            >
              {city.name}, {city.country}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}