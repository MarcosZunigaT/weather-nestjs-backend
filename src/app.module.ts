import { Module } from "@nestjs/common";
import { PresentationModule } from "./presentation/presentation.module";
import { WeatherService } from "./application/services/weather.service";
import { WeatherController } from "./presentation/controllers/weather.controller";
import { InfraestructureModule } from "./infraestructure/infraestructure.module";
import { WeatherApiAdapter } from "./infraestructure/adapters/weather-api.adapter";
import { WEATHER_API_PORT } from "./application/ports/weather-api.port";
import { ApplicationModule } from "./application/application.module";

@Module({
  imports: [PresentationModule, InfraestructureModule, ApplicationModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
