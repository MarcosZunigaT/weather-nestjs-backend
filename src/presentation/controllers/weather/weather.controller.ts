import { Controller, Get, Query } from '@nestjs/common';
import { WeatherService } from 'src/application/services/weather.service';

@Controller()
export class WeatherController {
    constructor(private readonly weatherService: WeatherService) {}

    @Get('weather')
    async getWeather(@Query('city') city: string): Promise<string> {
        try {
            const weather = await this.weatherService.getWeather(city);
            return weather;
        } catch (error) {
            return 'Error al obtener el clima.';
        }
    }
}
