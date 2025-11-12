import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export const apiKeyInterceptor: HttpInterceptorFn = (req, next) => {
  // Only add API key to TMDb requests
  if (req.url.includes(environment.tmdbBaseUrl)) {
    const modifiedReq = req.clone({
      setParams: {
        api_key: environment.tmdbApiKey
      }
    });
    return next(modifiedReq);
  }
  
  return next(req);
};