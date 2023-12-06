export interface Profile {
    id: number
    company: Company
    companyId: number
    firstName: string
    lastName: string
    username: string
    pin: any
    email: string
    password: any
    role: Role
    roleId: number
    passwordRecoveryToken: string
    passwordRecoveryTokenCreatedAt: any
    emailVerified: boolean
    emailVerificationToken: string
    hasChildren: any
    facebookId: string
    facebookToken: string
    googleId: string
    googleToken: string
    twoFactorEnabled: boolean
    authenticatorSecretKey: string
    lastLogin: any
    createdAt: string
    updatedAt: string
    deletedAt: any
    preferences: any
    customerDetails: CustomerDetails
}

  export interface Company {
    id: number
    name: string
    email: string
    logo: any
    address: string
    phone: any
    fax: any
    country: any
    city: string
    state: any
    vatNumber: string
    taxIdentificationCode: any
    registrationNumber: any
    status: boolean
    websiteLink: any
    facebookLink: any
    youtubeLink: any
    twitterLink: any
    createdAt: string
    updatedAt: string
    companySettings: any
  }

  export interface Role {
    id: number
    name: string
    slug: any
    description: string
    isShared: boolean
    isAssignedToAll: boolean
    status: number
    createdBy: any
    createdById: number
    hasChildren: boolean
    createdAt: string
    updatedAt: string
    deletedAt: any
  }

  export interface CustomerDetails {
    id: number
    companyId: number
    firstName: string
    lastName: string
    uuid: any
    account: any
    accountId: number
    user: any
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
