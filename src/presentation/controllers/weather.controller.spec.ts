import { Test, TestingModule } from "@nestjs/testing";
import { WeatherController } from "./weather.controller";
import { WEATHER_API_PORT } from "../../application/ports/weather-api.port";
import { WeatherResponseDto } from "../dtos/weather-response.dto";
import { ApiErrorResponseDto } from "../dtos/api-error-response.dto";
import { WeatherService } from "src/application/services/weather.service";

describe("WeatherController", () => {
  let service: WeatherService;
  let weatherController: WeatherController;
  const cityName = "Caracas";
  const weatherApiPortMock = { getWeather: jest.fn() };

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [WeatherController],
      providers: [
        WeatherService,
        {
          provide: WEATHER_API_PORT,
          useValue: weatherApiPortMock,
        },
      ],
    }).compile();

    service = app.get<WeatherService>(WeatherService);
    weatherController = app.get<WeatherController>(WeatherController);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("Debe retornar la información del clima", async () => {
    const mockWeather: WeatherResponseDto = {
      name: cityName,
      temp: 24,
      humidity: 80,
      description: "nubes dispersas",
    };

    jest.spyOn(service, "getWeather").mockResolvedValue(mockWeather as any);

    const result = await weatherController.getWeather(cityName);
    expect(service.getWeather).toHaveBeenCalledWith(cityName);
    expect(result).toBeInstanceOf(WeatherResponseDto);
    expect(result).toEqual(mockWeather);
  });

  it("Debe retornar error cuando la ciudad esta vacia", async () => {
    const err = new Error("Ciudad vacía");
    jest.spyOn(service, "getWeather").mockRejectedValue(err);

    const result = await weatherController.getWeather("");
    expect(service.getWeather).toHaveBeenCalledWith("");
    expect(result).toBeInstanceOf(ApiErrorResponseDto);
    expect(result).toEqual({ success: false, message: "Ciudad vacía" });
  });
});
