import { Module } from '@nestjs/common';
import { WeatherService } from './application/services/weather.service';
import { ApplicationModule } from './application/application.module';
import { PresentationModule } from './presentation/presentation.module';
import { WeatherController } from './presentation/controllers/weather/weather.controller';

@Module({
  imports: [ApplicationModule, PresentationModule],
  controllers: [WeatherController],
  providers: [WeatherService],
})
export class AppModule {}
