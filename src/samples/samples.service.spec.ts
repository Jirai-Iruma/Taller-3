import { NotFoundException } from '@nestjs/common';
import { CreateSampleDto } from './dto/create-sample.dto';
import {
  ExplorationSector,
  SampleProperty,
  SampleStatus,
} from './sample.enums';
import { SamplesService } from './samples.service';

// Muestra de ejemplo que se usa en todas las pruebas
const muestra: CreateSampleDto = {
  title: 'Martian Rock',
  description: 'A rock sample collected on Mars.',
  status: SampleStatus.CATALOGED,
  properties: [SampleProperty.CRYSTALLINE],
  collectedAt: '2026-12-15T12:00:00Z',
  sector: ExplorationSector.ALPHA_SUBSURFACE,
};

describe('SamplesService', () => {
  let service: SamplesService;

  beforeEach(() => {
    service = new SamplesService();
  });

  it('crea una muestra con un id generado', () => {
    const creada = service.create(muestra);

    expect(creada.id).toBeDefined();
    expect(creada.title).toBe('Martian Rock');
    expect(service.findAll()).toHaveLength(1);
  });

  it('busca una muestra por id', () => {
    const creada = service.create(muestra);

    expect(service.findOne(creada.id)).toEqual(creada);
  });

  it('lanza NotFoundException si el id no existe', () => {
    expect(() => service.findOne('no-existe')).toThrow(NotFoundException);
  });

  it('actualiza solo los campos enviados', () => {
    const creada = service.create(muestra);

    const actualizada = service.update(creada.id, {
      status: SampleStatus.QUARANTINED,
    });

    expect(actualizada.status).toBe(SampleStatus.QUARANTINED);
    expect(actualizada.title).toBe('Martian Rock');
  });

  it('elimina una muestra', () => {
    const creada = service.create(muestra);

    service.remove(creada.id);

    expect(service.findAll()).toHaveLength(0);
  });

  it('lanza NotFoundException al eliminar un id que no existe', () => {
    expect(() => service.remove('no-existe')).toThrow(NotFoundException);
  });
});
