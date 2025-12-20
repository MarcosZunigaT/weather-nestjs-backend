import { Injectable } from '@nestjs/common';

@Injectable()
export class WeatherService {

  constructor() {
  }
  async getWeather(city: string): Promise<string> {
    return `El clima en ${city} es soleado.`;
  }
}
