import { SamplesService } from '../samples.service';
import { SamplesResolver } from './samples.resolver';

describe('SamplesResolver', () => {
  let service: jest.Mocked<SamplesService>;
  let resolver: SamplesResolver;

  // Se usa un servicio falso para comprobar que el resolver solo delega
  beforeEach(() => {
    service = {
      findAll: jest.fn(),
      findOne: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      remove: jest.fn(),
    } as unknown as jest.Mocked<SamplesService>;
    resolver = new SamplesResolver(service);
  });

  it('samples llama a findAll del servicio', () => {
    resolver.findAll();

    expect(service.findAll).toHaveBeenCalled();
  });

  it('sample llama a findOne con el id', () => {
    resolver.findOne('1');

    expect(service.findOne).toHaveBeenCalledWith('1');
  });

  it('createSample llama a create con los datos', () => {
    const input = { title: 'Roca' } as any;

    resolver.create(input);

    expect(service.create).toHaveBeenCalledWith(input);
  });

  it('updateSample llama a update con el id y los datos', () => {
    resolver.update('1', { title: 'Nuevo' });

    expect(service.update).toHaveBeenCalledWith('1', { title: 'Nuevo' });
  });

  it('removeSample llama a remove con el id', () => {
    resolver.remove('1');

    expect(service.remove).toHaveBeenCalledWith('1');
  });
});
