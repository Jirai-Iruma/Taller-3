import { Args, ID, Mutation, Query, Resolver } from '@nestjs/graphql';
import { Sample } from '../sample.interface';
import { SamplesService } from '../samples.service';
import { CreateSampleDto } from '../dto/create-sample.dto';
import { UpdateSampleInput } from './sample.inputs';
import { SampleModel } from './sample.model';

/**
 * Consultas y mutaciones de GraphQL para las muestras.
 * No tiene lógica propia: usa SamplesService, el mismo que usa REST.
 */
@Resolver(() => SampleModel)
export class SamplesResolver {
  constructor(private readonly samplesService: SamplesService) {}

  /**
   * Lista todas las muestras.
   */
  @Query(() => [SampleModel], { name: 'samples' })
  findAll(): Sample[] {
    return this.samplesService.findAll();
  }

  /**
   * Obtiene una muestra por su id.
   */
  @Query(() => SampleModel, { name: 'sample' })
  findOne(@Args('id', { type: () => ID }) id: string): Sample {
    return this.samplesService.findOne(id);
  }

  /**
   * Crea una muestra.
   */
  @Mutation(() => SampleModel, { name: 'createSample' })
  create(@Args('input') input: CreateSampleDto): Sample {
    return this.samplesService.create(input);
  }

  /**
   * Actualiza los campos enviados de una muestra.
   */
  @Mutation(() => SampleModel, { name: 'updateSample' })
  update(
    @Args('id', { type: () => ID }) id: string,
    @Args('input') input: UpdateSampleInput,
  ): Sample {
    return this.samplesService.update(id, input);
  }

  /**
   * Elimina una muestra y devuelve la muestra eliminada.
   */
  @Mutation(() => SampleModel, { name: 'removeSample' })
  remove(@Args('id', { type: () => ID }) id: string): Sample {
    return this.samplesService.remove(id);
  }
}
