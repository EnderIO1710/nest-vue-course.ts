import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common";
import { map, Observable } from "rxjs";

@Injectable()
export class ResponceInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler<any>): Observable<any> {
    return next.handle().pipe(map((data) => ({
      status: 'OK',
      data,
    })));
  };
}

/**
 * {
  "status": "OK",
  "data": {
    "id": 1,
    "email": "asd",
    "userAgent": "ggg"
  }
}
 */