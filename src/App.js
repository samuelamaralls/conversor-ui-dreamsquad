import { useState } from "react";

function App() {
  const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");

  const handleCelsiusChange = (e) => {
    const c = e.target.value;
    setCelsius(c);

    if (c === "" || isNaN(c)) {
      setFahrenheit("");
      return;
    }

    const f = (parseFloat(c) * 9) / 5 + 32;
    setFahrenheit(f.toFixed(2));
  };

  const handleFahrenheitChange = (e) => {
    const f = e.target.value;
    setFahrenheit(f);

    if (f === "" || isNaN(f)) {
      setCelsius("");
      return;
    }

    const c = ((parseFloat(f) - 32) * 5) / 9;
    setCelsius(c.toFixed(2));
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-blue-300">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Conversor de Temperatura 🌡️
      </h1>

      <div className="bg-white p-6 rounded-2xl shadow-xl w-80 space-y-4">
        <div>
          <label className="block text-gray-600 font-medium">Celsius (°C)</label>
          <input
            type="number"
            value={celsius}
            onChange={handleCelsiusChange}
            className="w-full p-2 mt-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Digite °C"
          />
        </div>

        <div>
          <label className="block text-gray-600 font-medium">Fahrenheit (°F)</label>
          <input
            type="number"
            value={fahrenheit}
            onChange={handleFahrenheitChange}
            className="w-full p-2 mt-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Digite °F"
          />
        </div>
      </div>
    </div>
  );
}

export default App;
