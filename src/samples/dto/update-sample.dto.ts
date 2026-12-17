import { PartialType } from '@nestjs/mapped-types';
import { CreateSampleDto } from './create-sample.dto';

/**
 * Campos opcionales para actualizar parcialmente una muestra.
 */
export class UpdateSampleDto extends PartialType(CreateSampleDto) {}
