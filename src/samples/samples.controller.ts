import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateSampleDto } from './dto/create-sample.dto';
import { UpdateSampleDto } from './dto/update-sample.dto';
import { Sample } from './sample.interface';
import { SamplesService } from './samples.service';

/**
 * Endpoints REST para catalogar las muestras de exploración planetaria.
 */
@Controller('samples')
export class SamplesController {
  constructor(private readonly samplesService: SamplesService) {}

  /**
   * Lista todas las muestras.
   */
  @Get()
  findAll(): Sample[] {
    return this.samplesService.findAll();
  }

  /**
   * Obtiene una muestra por su identificador.
   */
  @Get(':id')
  findOne(@Param('id') id: string): Sample {
    return this.samplesService.findOne(id);
  }

  /**
   * Crea una muestra y devuelve su identificador generado.
   */
  @Post()
  create(@Body() input: CreateSampleDto): Sample {
    return this.samplesService.create(input);
  }

  /**
   * Actualiza parcialmente una muestra existente.
   */
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() input: UpdateSampleDto,
  ): Sample {
    return this.samplesService.update(id, input);
  }

  /**
   * Elimina una muestra existente.
   */
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string): void {
    this.samplesService.remove(id);
  }
}
