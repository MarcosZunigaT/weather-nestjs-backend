import { WeatherDataModel } from "../models/weather-data.model";

export const WEATHER_API_PORT = Symbol('WEATHER_API_PORT');

export interface WeatherApiPort {
    getWeather(city: string): Promise<WeatherDataModel>;
}