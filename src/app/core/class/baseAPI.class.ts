import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { AuthenticationService } from 'src/app/landing/authentication/authentication.service';
@Injectable({ providedIn: 'root' })
export abstract class BaseAPIClass {
  baseUrl: string;
  protected authenticationSubscription: any;
  protected binaryPlatformAuthenticationSubscription: any;
  constructor(
    protected httpClient: HttpClient,
    protected authService: AuthenticationService) {
    this.baseUrl = this.getBaseUrl;
  }

  getAsync <TData> (url: string, filterObject ? : any, headers: {[key: string]: any} = {}, ignoreAuth: boolean = false) {
    let queryString = '';
    if (filterObject) {
      const fitlerKeys: any[] = Object.keys(filterObject);
      if (fitlerKeys.length > 0) {
        queryString = '?';
      }
      fitlerKeys.forEach((key: any, index) => {
        if (filterObject[key] !== undefined && filterObject[key] !== null) {
          if (filterObject[key].toString().length) {
            queryString += `${key}=${filterObject[key]}&`;
          }
        }
      });
      if (
        fitlerKeys.length > 0 &&
        queryString[queryString.length - 1] === '&'
      ) {
        queryString = queryString.slice(0, -1);
      }
    }

    const authHeaders = ignoreAuth ? {} : this.getAuthHeadersAsync();
    const mergedHeaders = {
      ...headers,
      ...authHeaders,
      companyId: String(environment.companyId)
    };
    return this.httpClient.get < TData > (this.baseUrl + url + queryString, {
      headers: mergedHeaders,
    });
  }

  public postAsync < TData > (
    url: string,
    data: object = {},
    headers: {
      [key: string]: any
    } = {},
    ignoreAuth: boolean = false) {
    try {
      const authHeaders = ignoreAuth ? {} : this.getAuthHeadersAsync();
      const mergedHeaders = {
        ...headers,
        ...authHeaders,
        companyId: String(environment.companyId)
      };
      const httpResult = this.httpClient.post < TData > (this.baseUrl + url, data, {
        headers: mergedHeaders,
      });
      return httpResult;
    } catch (error) {
      alert(error);
    }
  }

  public putAsync < TData > (url: string, data: object = {}, headers: { [key: string]: any } = {}, ignoreAuth: boolean = false) {
    try {
      const authHeaders = ignoreAuth ? {} : this.getAuthHeadersAsync();
      const mergedHeaders = {
        ...headers,
        ...authHeaders,
        companyId: String(environment.companyId)
      };
      const httpResult = this.httpClient.put < TData > (this.baseUrl + url, data, {
        headers: mergedHeaders,
      });
      return httpResult;
    } catch (error) {
      alert(error);
    }
  }

  public deleteAsync <TData> (url: string, data: any = {}, headers: { [key: string]: any } = {}, ignoreAuth: boolean = false) {
    try {
      const authHeaders = ignoreAuth ? {} : this.getAuthHeadersAsync();
      const mergedHeaders = {
        ...headers,
        ...authHeaders,
        companyId: String(environment.companyId)
      };
      let httpParams = new HttpParams();
      Object.keys(data).forEach(function (key) {
        httpParams = httpParams.append(key, data[key]);
      });
      const httpResult = this.httpClient.delete < TData > (this.baseUrl + url, {
        headers: mergedHeaders,
        params: httpParams,
      });
      return httpResult;
    } catch (error) {
      alert(error);
    }
  }

  protected getAuthorizationHeader(token: string) {
    return `Bearer ${token}`;
  }

  protected getAuthHeadersAsync() {
    let token = null;
    token = this.authService.getAccessToken();
    const headers: { [key: string]: string } = {
      'no-redirect': 'true',
      'auth-type': this.authService.getAuthType(),
      Authorization: token ? this.getAuthorizationHeader(token) : '',
      'companyId': String(environment.companyId)
    };
    return headers;
  }

  public get getBaseUrl() {
    return environment.serverUrl;
  }
}
