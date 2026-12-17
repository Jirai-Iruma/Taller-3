import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { CreateSampleDto } from './dto/create-sample.dto';
import { UpdateSampleDto } from './dto/update-sample.dto';
import { Sample } from './sample.interface';

/**
 * Contiene las operaciones del catálogo y lo usan tanto REST como GraphQL.
 *
 * Por ahora los datos se guardan en memoria, por lo que se pierden al
 * reiniciar el servidor. Más adelante se puede cambiar por una base de datos.
 */
@Injectable()
export class SamplesService {
  private readonly samples = new Map<string, Sample>();

  /**
   * Devuelve todas las muestras.
   */
  findAll(): Sample[] {
    return [...this.samples.values()];
  }

  /**
   * Devuelve una muestra o lanza un error si el id no existe.
   */
  findOne(id: string): Sample {
    const sample = this.samples.get(id);
    if (!sample) {
      throw new NotFoundException(`Sample "${id}" was not found`);
    }

    return sample;
  }

  /**
   * Crea una muestra con un id único generado por el servidor.
   */
  create(input: CreateSampleDto): Sample {
    const sample: Sample = { id: randomUUID(), ...input };
    this.samples.set(sample.id, sample);
    return sample;
  }

  /**
   * Actualiza solo los campos enviados de una muestra existente.
   */
  update(id: string, input: UpdateSampleDto): Sample {
    const current = this.findOne(id);
    const updated: Sample = { ...current, ...input };
    this.samples.set(id, updated);
    return updated;
  }

  /**
   * Elimina una muestra y devuelve la muestra eliminada.
   */
  remove(id: string): Sample {
    const sample = this.findOne(id);
    this.samples.delete(id);
    return sample;
  }
}
