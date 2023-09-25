
  export interface LoginPayload {
    email: string;
    password: string;
    message?: string;
  }

  export interface SignupPayload {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    password: string;
    cPassword: string;
  }

  export interface User {
    _id: string;
    firstName: string;
    lastName: string;
    emailVerified: boolean;
    emailHash: string;
    passwordLastUpdated?: any;
    lastLogin: Date;
    phone?: any;
    email: string;
    createdAt: Date;
    updatedAt: Date;
  }

  export interface Credentials {
    user: User;
    token: string;
    session?: string;
  }

  export interface AuthenticationEvent {
    status: string;
    payload: any;
  }

  export interface ResetPasswordRequest {
    token: string;
    password: string;
    confirm_password: string;
}

export interface LoginSignupWithFacebookPayload {
  facebookId: string;
  facebookToken: string;
  email: string;
  lastName: string;
  firstName: string;
}


export interface LoginSignupWithGooglePayload {
  googleId: string;
  googleToken: string;
  email: string;
  lastName: string;
  firstName: string;
}
