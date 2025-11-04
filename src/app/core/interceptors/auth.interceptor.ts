import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const cookieService = inject(CookieService); // use inject() for DI
  // Only add header if shouldInterceptRequest logic matches
  if (request.urlWithParams.indexOf('addAuth=true') > -1) {
    const authRequest = request.clone({
      setHeaders: {
        'Authorization': cookieService.get('Authorization'),
      }
    });
    return next(authRequest);
  }
  return next(request);
};
