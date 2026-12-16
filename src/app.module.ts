import { Module } from '@nestjs/common';
import { SamplesModule } from './samples/samples.module';

/**
 * Root module for the planetary exploration API.
 */
@Module({
  imports: [SamplesModule],
})
export class AppModule {}
