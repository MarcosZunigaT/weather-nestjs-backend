import { Inject, Injectable } from "@nestjs/common";
import { WEATHER_API_PORT } from "../ports/weather-api.port";
import type { WeatherApiPort } from "../ports/weather-api.port";
import { WeatherResponseDto } from "src/presentation/dtos/weather-response.dto";

@Injectable()
export class WeatherService {
  constructor(
    @Inject(WEATHER_API_PORT)
    private readonly weatherApi: WeatherApiPort
  ) {}
  async getWeather(city: string): Promise<WeatherResponseDto> {
    return this.weatherApi.getWeather(city);
  }
}
