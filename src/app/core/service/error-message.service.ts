import { EventEmitter, Injectable, Input } from '@angular/core';
import { ErrorMessageObject } from '../model/error.model';

@Injectable({
  providedIn: 'root'
})
export class ErrorMessageService {
  private _errors: ErrorMessageObject[] = [];
  public errors$ = new EventEmitter<ErrorMessageObject[]>();

  constructor() { }

  get errors(): ErrorMessageObject[] {
    return this._errors;
  }

  public set(error: string, type: string, serviceUrl: string, log_id?: string) {
    this._errors.push({
      id: Date.now(),
      error: error,
      type: type,
      log_id: log_id?log_id:'',
      serviceUrl: serviceUrl
    });
    this.errors$.emit(this._errors);
  }

  public setErrorList(errors: string[], type: string, serviceUrl: string, log_id?: string) {
    for (const error of Object.values(errors)) {
      this._errors.push({
        id: Date.now(),
        error: error,
        type: type,
        log_id:  log_id?log_id:'',
        serviceUrl: serviceUrl
      });
    }
    this.errors$.emit(this._errors);
  }

  public clear() {
    this._errors = [];
    this.errors$.emit(this._errors);
  }
}
