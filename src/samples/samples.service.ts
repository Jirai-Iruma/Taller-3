import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { CreateSampleDto } from './dto/create-sample.dto';
import { UpdateSampleDto } from './dto/update-sample.dto';
import { Sample } from './sample.interface';

/**
 * Owns sample catalog operations and is shared by the API transports.
 *
 * This first iteration stores records in memory; records are reset when the
 * server restarts. A persistent repository can replace this storage later.
 */
@Injectable()
export class SamplesService {
  private readonly samples = new Map<string, Sample>();

  /**
   * Returns all catalog entries.
   */
  findAll(): Sample[] {
    return [...this.samples.values()];
  }

  /**
   * Returns one sample or throws when its identifier is unknown.
   */
  findOne(id: string): Sample {
    const sample = this.samples.get(id);
    if (!sample) {
      throw new NotFoundException(`Sample "${id}" was not found`);
    }

    return sample;
  }

  /**
   * Creates a sample with a unique server-generated identifier.
   */
  create(input: CreateSampleDto): Sample {
    const sample: Sample = { id: randomUUID(), ...input };
    this.samples.set(sample.id, sample);
    return sample;
  }

  /**
   * Updates only supplied fields of an existing sample.
   */
  update(id: string, input: UpdateSampleDto): Sample {
    const current = this.findOne(id);
    const updated: Sample = { ...current, ...input };
    this.samples.set(id, updated);
    return updated;
  }

  /**
   * Removes a sample and returns the deleted entry.
   */
  remove(id: string): Sample {
    const sample = this.findOne(id);
    this.samples.delete(id);
    return sample;
  }
}
