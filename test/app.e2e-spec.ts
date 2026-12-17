import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { RequestLoggingInterceptor } from '../src/common/request-logging.interceptor';

// Mutación para crear una muestra por GraphQL
const CREAR = `
  mutation ($input: CreateSampleInput!) {
    createSample(input: $input) { id title status sector }
  }`;

// Datos de ejemplo (en GraphQL los enums van con su clave)
const datos = {
  title: 'Abyssal Mold',
  description: 'Bioluminescent colony.',
  status: 'SCANNING',
  properties: ['ORGANIC', 'VOLATILE'],
  collectedAt: '2026-12-10T08:30:00Z',
  sector: 'ABYSSAL_ZONE',
};

describe('REST y GraphQL (e2e)', () => {
  let app: INestApplication;

  // Se crea la app igual que en main.ts
  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    app.useGlobalInterceptors(new RequestLoggingInterceptor());
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  // Envía una consulta o mutación a /graphql
  const graphql = (query: string, variables?: object) =>
    request(app.getHttpServer()).post('/graphql').send({ query, variables });

  it('crea y lista muestras por GraphQL', async () => {
    const creada = await graphql(CREAR, { input: datos });
    expect(creada.body.data.createSample.title).toBe('Abyssal Mold');

    const lista = await graphql('{ samples { id title } }');
    expect(lista.body.data.samples).toHaveLength(1);
  });

  it('una muestra creada por REST se ve en GraphQL', async () => {
    await request(app.getHttpServer())
      .post('/api/samples')
      .send({
        title: 'Martian Rock',
        description: 'A rock sample collected on Mars.',
        status: 'Cataloged',
        properties: ['Crystalline'],
        collectedAt: '2026-12-15T12:00:00Z',
        sector: 'Subsuelo Alpha',
      })
      .expect(201);

    const lista = await graphql('{ samples { title status sector } }');
    expect(lista.body.data.samples[0]).toEqual({
      title: 'Martian Rock',
      status: 'CATALOGED',
      sector: 'ALPHA_SUBSURFACE',
    });
  });

  it('actualiza solo los campos enviados por GraphQL', async () => {
    const creada = await graphql(CREAR, { input: datos });
    const id = creada.body.data.createSample.id;

    const respuesta = await graphql(
      `mutation ($id: ID!, $input: UpdateSampleInput!) {
         updateSample(id: $id, input: $input) { title status }
       }`,
      { id, input: { status: 'CATALOGED' } },
    );

    expect(respuesta.body.data.updateSample).toEqual({
      title: 'Abyssal Mold',
      status: 'CATALOGED',
    });
  });

  it('elimina una muestra por GraphQL', async () => {
    const creada = await graphql(CREAR, { input: datos });
    const id = creada.body.data.createSample.id;

    await graphql('mutation ($id: ID!) { removeSample(id: $id) { id } }', { id });

    const lista = await graphql('{ samples { id } }');
    expect(lista.body.data.samples).toEqual([]);
  });

  it('devuelve error si el id no existe', async () => {
    const respuesta = await graphql('{ sample(id: "no-existe") { id } }');

    expect(respuesta.body.errors[0].message).toContain('was not found');
  });

  it('rechaza datos inválidos', async () => {
    const respuesta = await graphql(CREAR, {
      input: { ...datos, title: '' },
    });

    expect(respuesta.body.errors).toBeDefined();
  });
});
