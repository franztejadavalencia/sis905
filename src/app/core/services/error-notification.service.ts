import { Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';

export interface SqlErrorPayload {
  message?: string;
  sqlMessage?: string;
  code?: string;
}

@Injectable({
  providedIn: 'root',
})
export class ErrorNotificationService {
  constructor(private toastr: ToastrService) {}

  showSqlError(error: any) {
    const payload: SqlErrorPayload = {
      message: error?.error?.message ?? error?.message,
      sqlMessage: error?.error?.sqlMessage ?? error?.sqlMessage,
      code: error?.error?.code ?? error?.code,
    };

    const title = payload.code ? `Error SQL: ${payload.code}` : 'Error SQL Server';

    const bodyLines: string[] = [];

    if (payload.message) {
      bodyLines.push(`Mensaje: ${payload.message}`);
    }
    if (payload.sqlMessage) {
      bodyLines.push(`SQL: ${payload.sqlMessage}`);
    }
    if (payload.code) {
      bodyLines.push(`Código: ${payload.code}`);
    }

    const body = bodyLines.join('\n');

    this.toastr.error(body, title, {
      disableTimeOut: false,
      timeOut: 10000,
      closeButton: true,
      progressBar: true,
      toastClass: 'ngx-toastr toast-error white-space-pre-line',
    });
  }
}
