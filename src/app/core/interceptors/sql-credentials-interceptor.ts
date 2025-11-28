import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { SqlAuthService } from '../services/sql-auth.service';

@Injectable()
export class SqlCredentialsInterceptor implements HttpInterceptor {
  constructor(private auth: SqlAuthService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Importante: NO interceptar el login
    if (req.url.includes('/auth/login')) {
      return next.handle(req);
    }

    const session = this.auth.getSession();

    if (!session) {
      // No hay sesión → dejamos pasar tal cual (AuthGuard se encarga del acceso)
      return next.handle(req);
    }

    // Adjuntamos user/password a cualquier body JSON
    if (req.body && typeof req.body === 'object') {
      const newBody = {
        ...req.body,
        user: session.user,
        password: session.password,
      };

      const cloned = req.clone({ body: newBody });
      return next.handle(cloned);
    }

    return next.handle(req);
  }
}
