import { Module } from "@nestjs/common";
import { WeatherService } from "./services/weather.service";
import { InfraestructureModule } from "src/infraestructure/infraestructure.module";
import { WeatherApiAdapter } from "src/infraestructure/adapters/weather-api.adapter";
import { WEATHER_API_PORT } from "./ports/weather-api.port";

@Module({
  imports: [InfraestructureModule],
  providers: [
    WeatherService,
    WeatherApiAdapter,
    { provide: WEATHER_API_PORT, useExisting: WeatherApiAdapter },
  ],
  exports: [
    WeatherService,
    WeatherApiAdapter,
    WEATHER_API_PORT,
  ],
})
export class ApplicationModule {}
