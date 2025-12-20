import { WeatherService } from 'src/application/services/weather.service';
export declare class WeatherController {
    private readonly weatherService;
    constructor(weatherService: WeatherService);
    getWeather(city: string): Promise<string>;
}
