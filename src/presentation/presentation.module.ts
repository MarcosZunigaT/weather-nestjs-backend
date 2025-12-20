import { Module } from '@nestjs/common';
import { WeatherController } from './controllers/weather/weather.controller';
import { ApplicationModule } from '../application/application.module';

@Module({
  imports: [ApplicationModule],
  controllers: [WeatherController]
})
export class PresentationModule {}
