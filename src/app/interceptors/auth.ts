import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, finalize, throwError } from 'rxjs';
import { LoadingService } from '../services/loading';

export const authInterceptor: HttpInterceptorFn = (req, next) => {  
  const loadingService = inject(LoadingService) as LoadingService;

  loadingService.show();

  const authReq = req.clone({
    setHeaders: {
      Authorization: 'Bearer fake-jwt-token'
    }
  });

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      console.error('HTTP Error:', error.message);
      alert(`Error: ${error.status} ${error.statusText}`);
      return throwError(() => error);
    }),
    finalize(() => {
      loadingService.hide();
    })
  );
};
