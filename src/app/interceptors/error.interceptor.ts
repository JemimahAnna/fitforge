import { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, retry, throwError } from 'rxjs';
import { ErrorHandlerService } from '../services/error-handler.service';

export const errorInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
) => {
  const errorHandler = inject(ErrorHandlerService);

  return next(req).pipe(
    retry({ count: 2, delay: 1000 }),
    catchError((error: HttpErrorResponse) => {
      let message = 'An unexpected error occurred';
      if (error.status === 0) {
        message = 'Network error — please check your connection';
      } else if (error.status === 404) {
        message = 'Requested resource not found';
      } else if (error.status >= 500) {
        message = 'Server error — please try again later';
      } else if (error.message) {
        message = error.message;
      }
      errorHandler.handleError(message);
      return throwError(() => error);
    })
  );
};
