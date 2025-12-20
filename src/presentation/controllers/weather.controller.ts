import { Controller, Get, Query } from '@nestjs/common';
import { WeatherService } from 'src/application/services/weather.service';
import { WeatherResponseDto } from '../dtos/weather-response.dto';
import { ApiErrorResponseDto } from '../dtos/api-error-response.dto';

@Controller()
export class WeatherController {
    constructor(private readonly weatherService: WeatherService) {}

    @Get('weather')
    async getWeather(@Query('city') city: string): Promise<WeatherResponseDto | ApiErrorResponseDto> {
        try {
            const weather = await this.weatherService.getWeather(city);
            const response = new WeatherResponseDto();
            response.name = weather.name;
            response.temp = weather.temp;
            response.humidity = weather.humidity;
            response.description = weather.description;
            return response;
        } catch (error) {
            const errorResponse = new ApiErrorResponseDto();
            errorResponse.success = false;
            errorResponse.message = error.message;
            return errorResponse;
        }
    }
}
