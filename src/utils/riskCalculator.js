export const calculateRisk = (windSpeed, temp) => {
    if (windSpeed > 15) return "HIGH";
    if (windSpeed > 8) return "MEDIUM";
    return "LOW";
  };