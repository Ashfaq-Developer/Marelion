import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BaseAPIClass } from "src/app/core/class/baseAPI.class";
import { AuthenticationService } from "./authentication.service";
import { LoginSignupWithFacebookPayload, LoginSignupWithGooglePayload } from "./authentication.model";
import { firstValueFrom } from "rxjs";
import { ApplicationDataService } from "src/app/core/service/application-data.service";
declare const gapi: any;

@Injectable({providedIn: 'root'})
export class SocialAuthService extends BaseAPIClass {
    private auth2: any;
    private readonly URL_LOGIN_SIGNUP_WITHFACEBOOK: string = 'auth/login-with-facebook';
    private readonly URL_LOGIN_SIGNUP_WITHGOOGLE: string = 'auth/login-with-google';

    constructor(
        protected override httpClient: HttpClient,
        protected authneticationService: AuthenticationService,
        private applicationDataService: ApplicationDataService
    ) {
        super(httpClient, authneticationService);
    }

    loadGoogleAuthLibrary() {
          gapi.load('auth2', () => {
           gapi.auth2.init({
            client_id: '205553670283-phra3mj3u8mfc9osaknla1567op0006c.apps.googleusercontent.com',
          });
        })
    }

    async signInWithGoogle() {
        try {
            this.loadGoogleAuthLibrary();
            setTimeout(async () => {
                this.auth2 = gapi.auth2.getAuthInstance();
                console.log(this.auth2);
                this.auth2.signIn().then(async response =>{
                    console.log(response);
                    console.log(gapi.auth2.BasicProfile);
                    const payload: LoginSignupWithGooglePayload = {
                        googleId: response.Sx.T6,
                        googleToken: response.Oc.access_token,
                        firstName: response.Sx.q8,
                        lastName: response.Sx.y6,
                        email: response.Sx.Ny,
                    };
                    const userResponse: any = await this.loginSignupWithGoogle(payload);
                    this.authneticationService.setCredentials(userResponse);
                    await this.applicationDataService.fetchAppDataAsync();
                    location.href = '/';
                });
            }, 1000);
        } catch (error) {
            console.error('Google sign-in error', error);
            return null;
        }
    }

    public async loginSignupWithFacebook(payload: LoginSignupWithFacebookPayload) {
        return await firstValueFrom(this.postAsync(this.URL_LOGIN_SIGNUP_WITHFACEBOOK, payload, {}, true));
    }

    public async loginSignupWithGoogle(payload: LoginSignupWithGooglePayload) {
        return await firstValueFrom(this.postAsync(this.URL_LOGIN_SIGNUP_WITHGOOGLE, payload, {}, true));
    }

}