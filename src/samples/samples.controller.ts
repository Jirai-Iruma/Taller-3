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
 * REST endpoints for cataloging planetary exploration samples.
 */
@Controller('samples')
export class SamplesController {
  constructor(private readonly samplesService: SamplesService) {}

  /**
   * Lists every cataloged sample.
   */
  @Get()
  findAll(): Sample[] {
    return this.samplesService.findAll();
  }

  /**
   * Retrieves one sample by its unique identifier.
   */
  @Get(':id')
  findOne(@Param('id') id: string): Sample {
    return this.samplesService.findOne(id);
  }

  /**
   * Creates a sample and returns its generated identifier.
   */
  @Post()
  create(@Body() input: CreateSampleDto): Sample {
    return this.samplesService.create(input);
  }

  /**
   * Partially updates an existing sample.
   */
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() input: UpdateSampleDto,
  ): Sample {
    return this.samplesService.update(id, input);
  }

  /**
   * Deletes an existing sample.
   */
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string): void {
    this.samplesService.remove(id);
  }
}
