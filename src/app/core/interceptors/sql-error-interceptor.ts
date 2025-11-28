import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpErrorResponse,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';
import { ErrorNotificationService } from '../services/error-notification.service';

@Injectable()
export class SqlErrorInterceptor implements HttpInterceptor {
  constructor(private errorNotifier: ErrorNotificationService) {}

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler,
  ): Observable<HttpEvent<any>> {
    return next.handle(req).pipe(
      catchError((err: any) => {
        if (err instanceof HttpErrorResponse) {
          this.errorNotifier.showSqlError(err);
        }
        return throwError(() => err);
      }),
    );
  }
}
