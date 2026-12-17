import { InputType, PartialType } from '@nestjs/graphql';
import { CreateSampleDto } from '../dto/create-sample.dto';

/**
 * Datos para actualizar una muestra en GraphQL.
 * Es igual a CreateSampleDto pero con todos los campos opcionales.
 */
@InputType()
export class UpdateSampleInput extends PartialType(CreateSampleDto) {}
