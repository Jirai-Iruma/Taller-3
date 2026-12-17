import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { SamplesModule } from './samples/samples.module';

/**
 * Módulo raíz de la API de exploración planetaria.
 * GraphQL se configura con el enfoque "code first": el esquema se genera
 * a partir de los decoradores y se expone en /graphql.
 */
@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: true,
    }),
    SamplesModule,
  ],
})
export class AppModule {}
