import { EventEmitter, Injectable, Output } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpResponse
} from '@angular/common/http';
import { catchError, Observable } from 'rxjs';
import { Router } from '@angular/router';
import { environment } from '@env/environment';
import { ApplicationEventService } from 'src/app/shared/services/applcation-event.service';
import { ErrorMessageService } from '../service/error-message.service';
import { AuthenticationService } from 'src/app/landing/authentication/authentication.service';

@Injectable()
export class ErrorHandlerInterceptor implements HttpInterceptor {

  @Output() emitData = new EventEmitter();

  constructor(
    private router: Router,
    private applicationEvent: ApplicationEventService,
    private errorMessageService: ErrorMessageService,
    private authService: AuthenticationService,
  ) { }

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(request).pipe(catchError(error => this.errorHanler(error)));
  }

  private errorHanler(response: HttpResponse<any>): Observable<HttpEvent<any>> {
    const errorResponse: any = response;

    switch (errorResponse.status) {
      case 401:
      case 417:
        const authError = errorResponse.error.errors || errorResponse.error.message;
        this.errorMessageService.setErrorList(authError, 'Auth', response.url);
        this.applicationEvent.fireGenericEvent({ name: 'auth-error' });
        this.authService.setCredentials();
        if (authError[0].tokenStatus == 'token_not_found' || authError[0].tokenStatus == 'token_expired') {
          this.router.navigateByUrl('/auth/sign-in?logged_out=' + authError[0].tokenStatus);
        }
        break;
      case 415:
        this.errorMessageService.clear();
        let payloadError = errorResponse.error.title;
        // this.errorMessageService.requestPayloadErrors(payloadError, 'Payload Error', response.url);
        this.applicationEvent.fireGenericEvent({ name: 'request-data-error' });
        break;
      case 422:
        const validationErrors = errorResponse.error.errors || errorResponse.error.message;
        if (validationErrors !== null) {
          this.errorMessageService.clear();
          // this.errorMessageService.setValidationErrors(validationErrors, 'Validation', response.url);
          this.applicationEvent.fireGenericEvent({ name: 'validation' });
        }
        break;
      case 404:
      case 500:
        const serveError = errorResponse.error.errors || errorResponse.error.message;
        this.errorMessageService.clear();

        this.errorMessageService.setErrorList(serveError, 'Server', response.url);
        this.applicationEvent.fireGenericEvent({ name: 'internal-server' });
        break;
      case 503:
        this.router.navigateByUrl('under-maintenance');
        break;
      default:
        const errors = errorResponse.error.errors || errorResponse.error.message;
        this.errorMessageService.clear();
        this.errorMessageService.setErrorList(errors, 'Server', response.url);
    }

    if (!environment.production) {
      console.error('Request error', response);
    }

    throw response;
  }
}
