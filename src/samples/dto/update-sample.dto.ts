import { PartialType } from '@nestjs/mapped-types';
import { CreateSampleDto } from './create-sample.dto';

/**
 * Optional validated fields for a partial sample update.
 */
export class UpdateSampleDto extends PartialType(CreateSampleDto) {}
