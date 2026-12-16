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
 * Validated fields required to register a sample.
 */
export class CreateSampleDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  title!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  description!: string;

  @IsEnum(SampleStatus)
  status!: SampleStatus;

  @IsArray()
  @ArrayUnique()
  @IsEnum(SampleProperty, { each: true })
  properties!: SampleProperty[];

  @IsDateString()
  collectedAt!: string;

  @IsEnum(ExplorationSector)
  sector!: ExplorationSector;
}
