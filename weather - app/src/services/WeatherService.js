const WeatherService = {
  API_KEY: "5fa0ecae75284e2ea0905140250812",

  async getWeather(city = "Wendell, NC") {
    const url = `https://api.weatherapi.com/v1/forecast.json?key=${this.API_KEY}&q=${city}&days=3&aqi=no&alerts=no`;

    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Weather API request failed");
      }

      return await response.json();
    } catch (error) {
      console.error("Weather API Error:", error);
      return null;
    }
  }
};

export default WeatherService;
