import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import {
  ExplorationSector,
  SampleProperty,
  SampleStatus,
} from '../sample.enums';

// Se registran los enums para que GraphQL los reconozca
registerEnumType(SampleStatus, { name: 'SampleStatus' });
registerEnumType(SampleProperty, { name: 'SampleProperty' });
registerEnumType(ExplorationSector, { name: 'ExplorationSector' });

/**
 * Muestra tal como se ve en GraphQL (igual a la interfaz Sample de REST).
 */
@ObjectType('Sample')
export class SampleModel {
  @Field(() => ID)
  id!: string;

  @Field()
  title!: string;

  @Field()
  description!: string;

  @Field(() => SampleStatus)
  status!: SampleStatus;

  @Field(() => [SampleProperty])
  properties!: SampleProperty[];

  @Field()
  collectedAt!: string;

  @Field(() => ExplorationSector)
  sector!: ExplorationSector;
}
