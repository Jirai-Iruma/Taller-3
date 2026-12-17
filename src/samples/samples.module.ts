import { Module } from '@nestjs/common';
import { SamplesResolver } from './graphql/samples.resolver';
import { SamplesController } from './samples.controller';
import { SamplesService } from './samples.service';

/**
 * Registra el controlador REST, el resolver de GraphQL y el servicio
 * que ambos comparten.
 */
@Module({
  controllers: [SamplesController],
  providers: [SamplesService, SamplesResolver],
  exports: [SamplesService],
})
export class SamplesModule {}
