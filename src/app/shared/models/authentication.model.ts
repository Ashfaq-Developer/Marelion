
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
    id?: number;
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
    customer?:any;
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

export interface Customer {
  id: number
  companyId: number
  firstName: string
  lastName: string
  account: any
  accountId: number
  user: User
  userId: number
  birthday: any
  email: string
  documentTypeId: any
  documentType: any
  documentTypeOption: any
  documentNumber: any
  customerTypeId: any
  customerType: any
  customerTypeOption: any
  genderId: any
  gender: any
  genderOption: any
  phone: any
  mobile: any
  acceptCreditSale: boolean
  isDefault: boolean
  active: boolean
  availablePoints: number
  creditLimit: number
  dailyCreditLimits: number
  balance: number
  createdAt: string
  deletedAt: any
  updatedAt: string
  hasChildren: boolean
  addresses: any[]
  pointsEarned: any
}

export enum Gender {
   Male = 197,
   Female = 198
}