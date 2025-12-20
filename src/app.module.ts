import { Module } from '@nestjs/common';
import { PresentationModule } from './presentation/presentation.module';
import { WeatherService } from './application/services/weather.service';
import { WeatherController } from './presentation/controllers/weather/weather.controller';

@Module({
  imports: [PresentationModule],
  controllers: [WeatherController],
  providers: [
    WeatherService,
  ],
})
export class AppModule {}
