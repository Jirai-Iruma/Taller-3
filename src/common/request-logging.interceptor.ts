import {
  CallHandler,
  ExecutionContext,
  Injectable,
  Logger,
  NestInterceptor,
} from '@nestjs/common';
import { GqlContextType, GqlExecutionContext } from '@nestjs/graphql';
import { Request, Response } from 'express';
import { Observable, tap } from 'rxjs';

/**
 * Interceptor (AOP) que registra cada petición, tanto REST como GraphQL,
 * sin tener que escribir logs dentro de los controladores o resolvers.
 */
@Injectable()
export class RequestLoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger(RequestLoggingInterceptor.name);

  /**
   * Registra la operación, el resultado y el tiempo que tardó.
   * No se registra el contenido (body) de la petición.
   */
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<unknown> {
    const inicio = Date.now();
    const operacion = this.getOperation(context);

    return next.handle().pipe(
      tap({
        next: () => {
          const tiempo = Date.now() - inicio;
          this.logger.log(`${operacion} ${this.getStatus(context)} ${tiempo}ms`);
        },
        error: (error) => {
          const tiempo = Date.now() - inicio;
          this.logger.error(`${operacion} falló ${error.status ?? 500} ${tiempo}ms`);
        },
      }),
    );
  }

  /**
   * Devuelve "GET /api/samples" para REST o "GraphQL Query.samples" para GraphQL.
   */
  private getOperation(context: ExecutionContext): string {
    if (context.getType<GqlContextType>() === 'graphql') {
      const info = GqlExecutionContext.create(context).getInfo();
      return `GraphQL ${info.parentType.name}.${info.fieldName}`;
    }

    const request = context.switchToHttp().getRequest<Request>();
    return `${request.method} ${request.originalUrl}`;
  }

  /**
   * Código HTTP en REST. En GraphQL no aplica, así que se muestra "OK".
   */
  private getStatus(context: ExecutionContext): string | number {
    if (context.getType<GqlContextType>() === 'graphql') {
      return 'OK';
    }

    return context.switchToHttp().getResponse<Response>().statusCode;
  }
}
