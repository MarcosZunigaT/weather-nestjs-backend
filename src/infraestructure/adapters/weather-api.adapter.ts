import { Injectable } from "@nestjs/common";
import axios from "axios";
import { WeatherDataModel } from "src/application/models/weather-data.model";
import { WeatherApiPort } from "src/application/ports/weather-api.port";

@Injectable()
export class WeatherApiAdapter implements WeatherApiPort {
  async getWeather(city: string): Promise<WeatherDataModel> {
    const apiKey = process.env.WEATHER_API_KEY;
    if (!apiKey) {
      throw new Error("API key for weather service is not defined.");
    }
    const baseUrl = process.env.WEATHER_API_URL;
    const url = `${baseUrl}/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=es`;
    const response = await axios.get(url);
    const data = response.data;
    return {
      name: data.name,
      temp: data.main?.temp,
      humidity: data.main?.humidity,
      description: data.weather?.[0]?.description ?? "",
    };
  }
}
