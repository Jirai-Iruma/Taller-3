import {
  CallHandler,
  ExecutionContext,
  Injectable,
  Logger,
  NestInterceptor,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { Observable, tap } from 'rxjs';

/**
 * Logs HTTP request outcomes across controllers using Nest's interceptor lifecycle.
 */
@Injectable()
export class RequestLoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger(RequestLoggingInterceptor.name);

  /**
   * Logs method, path, status, and elapsed time without logging request payloads.
   */
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<unknown> {
    const request = context.switchToHttp().getRequest<Request>();
    const response = context.switchToHttp().getResponse<Response>();
    const startedAt = Date.now();
    const requestLabel = `${request.method} ${request.originalUrl}`;

    return next.handle().pipe(
      tap({
        next: () =>
          this.logger.log(
            `${requestLabel} ${response.statusCode} ${Date.now() - startedAt}ms`,
          ),
        error: () =>
          this.logger.error(
            `${requestLabel} failed ${response.statusCode} ${Date.now() - startedAt}ms`,
          ),
      }),
    );
  }
}
