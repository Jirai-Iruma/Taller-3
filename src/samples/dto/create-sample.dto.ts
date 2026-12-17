import { Field, InputType } from '@nestjs/graphql';
import {
  ArrayUnique,
  IsArray,
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsString,
  MaxLength,
} from 'class-validator';
import {
  ExplorationSector,
  SampleProperty,
  SampleStatus,
} from '../sample.enums';

/**
 * Datos validados que se necesitan para registrar una muestra.
 * Se usa en REST (class-validator) y en GraphQL (@InputType y @Field).
 */
@InputType('CreateSampleInput')
export class CreateSampleDto {
  @Field()
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  title!: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  description!: string;

  @Field(() => SampleStatus)
  @IsEnum(SampleStatus)
  status!: SampleStatus;

  @Field(() => [SampleProperty])
  @IsArray()
  @ArrayUnique()
  @IsEnum(SampleProperty, { each: true })
  properties!: SampleProperty[];

  @Field()
  @IsDateString()
  collectedAt!: string;

  @Field(() => ExplorationSector)
  @IsEnum(ExplorationSector)
  sector!: ExplorationSector;
}
