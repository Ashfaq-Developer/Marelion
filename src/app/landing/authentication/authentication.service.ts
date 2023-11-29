import { HttpClient } from '@angular/common/http';
import { EventEmitter, Injectable } from '@angular/core';
import { Observable, firstValueFrom } from 'rxjs';
import { map } from 'rxjs/operators';
import { AuthenticationEvent, Credentials } from './authentication.model';
import { LocalStorageService } from './local-storage.service';
import { Response } from '../../shared/models/response';
import { environment } from '@env/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthenticationService{
  protected _credentials: Credentials | null;
  protected authType = 'User';
  protected credentialsKey = 'credentials';
  protected AUTHENTICATION_EVENT_LOGGED_IN = 'logged-in';
  protected AUTHENTICATION_EVENT_LOGGED_OUT = 'logged-out';
  protected FORGOT_PASSWORD_ASYNC = 'auth/forgot-password';
  protected RESET_PASSWORD_ASYNC = 'auth/reset-password';
  private readonly URL_LOGIN: string = 'auth/login';
  private readonly URL_SIGNUP: string = 'auth/register';
  private baseUrl: string;
  public onAuthenticationChange = new EventEmitter<AuthenticationEvent>();
  // private readonly URL_UPDATE_PASSWORD: string = 'auth/user/password-update';

  constructor(
    protected httpClient: HttpClient,
    protected localStorageService: LocalStorageService) {
    const savedCredentials = this.localStorageService.getItem(this.credentialsKey);
    if (savedCredentials) {
      this._credentials = JSON.parse(savedCredentials);
    }
    this.baseUrl = this.getBaseUrl;
  }

  public login(payload: any): Observable<Credentials> {
    const headers: { [key: string]: string; } = { 'no-redirect': 'true', 'X-Forwarded-For': '127.0.0.1' };
    return this.httpClient
      .post<Credentials>(this.baseUrl + this.URL_LOGIN, payload, {
        headers: headers,
      })
      .pipe(
        map((body: Credentials) => {
          this.setCredentials(body);
          return body;
        })
      );
  }

  public setCredentials(credentials?: Credentials) {
    this._credentials = credentials || null;
    if (credentials) {
      const authenticationEvent: AuthenticationEvent = {
        status: this.AUTHENTICATION_EVENT_LOGGED_IN,
        payload: this._credentials,
      };
      this.onAuthenticationChange.emit(authenticationEvent);
      this.localStorageService.setItem(
        this.credentialsKey,
        JSON.stringify(credentials)
      );
    } else {
      this.localStorageService.clearItem(this.credentialsKey);
    }
  }

  public forgotPasswordAsync(email: any) {
    return this.httpClient.post<Response>(this.baseUrl + this.FORGOT_PASSWORD_ASYNC, email, {});
  }

  public resetPasswordAsync(payload: any) {
    return this.httpClient.post<Response>(this.baseUrl + this.RESET_PASSWORD_ASYNC, payload, {});
  }

  public isAuthenticated(): boolean {
    return !!this.credentials;
  }

  get credentials(): Credentials | null {
    return this._credentials;
  }

  public getAccessToken(): string | null {
    let credentialsString = this.localStorageService.getItem(this.credentialsKey);
    if(credentialsString) {
      this._credentials = JSON.parse(credentialsString);
      return this.credentials.token;
    } else {
      return null
    }
  }

  public getAuthType() {
    return this.authType;
  }

  protected getAuthorizationHeader(token: string) {
    return `Bearer ${token}`;
  }

  public get getBaseUrl() {
    return environment.serverUrl;
  }

  protected getAuthHeadersAsync() {
    let token = null;
    token = this.getAccessToken();
    const headers: { [key: string]: string } = {
      'no-redirect': 'true',
      'auth-type': this.getAuthType(),
      Authorization: token ? this.getAuthorizationHeader(token) : '',
    };
    return headers;
  }

  public signOut() {
    const authenticationEvent: AuthenticationEvent = {
      status: this.AUTHENTICATION_EVENT_LOGGED_OUT,
      payload: {}
    };
    this.onAuthenticationChange.emit(authenticationEvent);
    this.setCredentials();
  }

  public signup(payload: any): Observable<Credentials> {
    const headers: { [key: string]: string; } = { 'no-redirect': 'true', 'X-Forwarded-For': '127.0.0.1', 'Company-Id': '1' };
    return this.httpClient
      .post<Credentials>(this.baseUrl + this.URL_SIGNUP, payload, {
        headers: headers,
      })
  }

  // public async updatePasswordAsync(payload: any) {
  //   return await firstValueFrom(this.postAsync(this.URL_UPDATE_PASSWORD, payload, {}));
  // }
}
