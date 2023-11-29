import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BaseAPIClass } from "src/app/core/class/baseAPI.class";
import { AuthenticationService } from "./authentication.service";
import { LoginSignupWithFacebookPayload, LoginSignupWithGooglePayload } from "./authentication.model";
import { firstValueFrom } from "rxjs";
import { ApplicationDataService } from "src/app/core/service/application-data.service";
import { ApplicationEventService } from "src/app/shared/services/applcation-event.service";
import { AlertService } from "src/app/shared/services/alert.service";
declare const gapi: any;
declare const google: any;

@Injectable({providedIn: 'root'})
export class SocialAuthService extends BaseAPIClass {
    private readonly URL_LOGIN_SIGNUP_WITHFACEBOOK: string = 'auth/login-with-facebook';
    private readonly URL_LOGIN_SIGNUP_WITHGOOGLE: string = 'auth/login-with-google';
    private readonly GOOGLE_AUTH_CLIENT_ID: string = '975565770186-g624ilbipovq4lsnfa52v5u4h9tu54tt.apps.googleusercontent.com';
    // private readonly GOOGLE_AUTH_CLIENT_ID: string = '205553670283-phra3mj3u8mfc9osaknla1567op0006c.apps.googleusercontent.com';
    private readonly URL_UPDATE_PASSWORD: string = 'auth/user/password-update';

    constructor(
        protected override httpClient: HttpClient,
        protected authneticationService: AuthenticationService,
        private applicationEvent: ApplicationEventService,
        private alertService: AlertService
    ) {
        super(httpClient, authneticationService);
    }

    async signInWithGoogle(creditionals: any) {
        try {
            this.applicationEvent.fireGenericEvent({name: 'mega-loading-start'});
            const payload: LoginSignupWithGooglePayload = {
                clientId: creditionals.clientId,
                credential: creditionals.credential
            };
            const response: any = await this.loginSignupWithGoogle(payload);
            this.authneticationService.setCredentials(response);
            setTimeout(()=> {
                this.applicationEvent.fireGenericEvent({name: 'mega-loading-end'});
                location.href = '/';
            }, 1000)
        } catch (error) {
            console.error('Google sign-in error', error);
            this.alertService.errorMessage("Error", error);
            this.applicationEvent.fireGenericEvent({name: 'mega-loading-end'});

        }
    }

    public async loginSignupWithFacebook(payload: LoginSignupWithFacebookPayload) {
        return await firstValueFrom(this.postAsync(this.URL_LOGIN_SIGNUP_WITHFACEBOOK, payload, {}, true));
    }

    public async loginSignupWithGoogle(payload: LoginSignupWithGooglePayload) {
        return await firstValueFrom(this.postAsync(this.URL_LOGIN_SIGNUP_WITHGOOGLE, payload, {}, true));
    }

    private initGoogleAuthLibaray() {
        google.accounts.id.initialize({
            client_id: this.GOOGLE_AUTH_CLIENT_ID,
            callback: (response)=> {
                this.signInWithGoogle(response);
            }
        });
    }

    public initGoogleAuthPrompt() {
        if(!this.authneticationService.isAuthenticated()) {
            setTimeout(()=>{
                this.initGoogleAuthLibaray();
                google.accounts.id.prompt();
            }, 500);
        }
    }

    public initGoogleAuthButton() {
        if(!this.authneticationService.isAuthenticated()) {
            setTimeout(()=> {
                const parent = document.getElementById('google-button');
                google.accounts.id.renderButton(parent, {theme: "filled_blue", size: "large", width: "100%"});
            }, 500);
        }
    }

    public async updatePasswordAsync(payload: any) {
        return await firstValueFrom(this.postAsync(this.URL_UPDATE_PASSWORD, payload, {}));
    }

    
}