import { Test, TestingModule } from '@nestjs/testing';
import { WeatherService } from './weather.service';
import { WEATHER_API_PORT } from '../ports/weather-api.port';

describe('AppService - Weather', () => {
  let service: WeatherService;
  const mockWeatherApi = { getWeather: jest.fn() };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        WeatherService,
        { provide: WEATHER_API_PORT, useValue: mockWeatherApi },
      ],
    }).compile();

    service = module.get<WeatherService>(WeatherService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('Caso exitoso se retorno la data', async () => {
    const city = 'Madrid';
    const expected = {
      name: 'Madrid',
      temp: 20,
      humidity: 50,
      description: 'Sunny',
    };
    mockWeatherApi.getWeather.mockResolvedValue(expected);

    const result = await service.getWeather(city);
    expect(result).toEqual(expected);
    expect(mockWeatherApi.getWeather).toHaveBeenCalledTimes(1);
    expect(mockWeatherApi.getWeather).toHaveBeenCalledWith(city);
  });

  it('should propagate errors from the weather API', async () => {
    const city = 'Unknown';
    const err = new Error('Not found');
    mockWeatherApi.getWeather.mockRejectedValue(err);

    await expect(service.getWeather(city)).rejects.toThrow(err);
    expect(mockWeatherApi.getWeather).toHaveBeenCalledTimes(1);
    expect(mockWeatherApi.getWeather).toHaveBeenCalledWith(city);
  });
});
