import { Injectable } from "@angular/core";
declare const gapi: any;

@Injectable({providedIn: 'root'})
export class SocialAuthService {

    private auth2: any;

    constructor() {

    }

    loadGoogleAuthLibrary() {
          gapi.load('auth2', () => {
           gapi.auth2.init({
            client_id: '975565770186-psadf4hrn6pj57ackfpm06dohk274q8f.apps.googleusercontent.com',
          });
        })
    }

    async signInWithGoogle() {
        try {
            this.loadGoogleAuthLibrary();
            setTimeout(async () => {
                this.auth2 = gapi.auth2.getAuthInstance();
                console.log('this.auth',this.auth2);
                this.auth2.signIn().then(response =>{
                    console.log('check response of api google', response);
                    const user = response.getAuthResponse();
                    console.log('check user of api google', user);
                });

            }, 1000);
        } catch (error) {
            console.error('Google sign-in error', error);
            return null;
        }
    }
}