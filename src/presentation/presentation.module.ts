import { Module } from '@nestjs/common';
import { WeatherController } from './controllers/weather.controller';
import { ApplicationModule } from '../application/application.module';
import { WeatherService } from 'src/application/services/weather.service';

@Module({
  imports: [ApplicationModule],
  controllers: [WeatherController],
  providers: [WeatherService],
})
export class PresentationModule {}
