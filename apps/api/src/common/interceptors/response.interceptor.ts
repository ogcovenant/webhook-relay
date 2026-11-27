import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { map, Observable } from 'rxjs';

export interface ApiResponse<T = unknown> {
  success: true;
  message?: string;
  data?: T;
  timestamp: string;
}

function isEnvelope(value: unknown): value is { message?: string; data?: unknown } {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    return false;
  }
  const keys = Object.keys(value);
  return keys.length > 0 && keys.every((key) => key === 'message' || key === 'data');
}

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, ApiResponse<T>> {
  intercept(_context: ExecutionContext, next: CallHandler<T>): Observable<ApiResponse<T>> {
    return next.handle().pipe(
      map((result) => {
        const timestamp = new Date().toISOString();

        if (isEnvelope(result)) {
          return {
            success: true,
            ...(result.message !== undefined ? { message: result.message } : {}),
            ...(result.data !== undefined ? { data: result.data as T } : {}),
            timestamp,
          };
        }

        return {
          success: true,
          data: result,
          timestamp,
        };
      }),
    );
  }
}
