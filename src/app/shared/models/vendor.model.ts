export interface Order {
  id: number
  orderNo: string
  orderId: any
  company: any
  companyId: number
  uuid: string
  source: number
  invoiceNo: any
  mode: string
  customer: any
  accountName: string
  accountId: number
  salesmanId: number
  bookerId: number
  storeId: number
  terminalId: number
  zReportId: number
  paymentType: number
  invoiceDate: string
  dueDate: string
  isSplit: boolean
  splitType: number
  isPlaced: boolean
  isPlacementConfirmed: boolean
  discountValueHolder: number
  discountPercentage: number
  discountAmount: number
  subTotal: number
  vatTotal: number
  total: number
  amountReceived: number
  changeAmount: number
  balance: number
  totalPointsEarned: number
  orderStatusId: number
  orderStatus: string
  createdAt: string
  updatedAt: string
  products: any[]
  invoice: any
  reservationTable: any
  reservation: any;
  shippingCost: number;
  notes: string
}

export interface Medias {
  "1": any[]
  "2": any[]
  "3": Links[]
  "4": any[]
  "5": any[]
  "6": any[]
  "7": any[]
  "8": any[]
}

export interface OrderResponse {
  data: OrderResponseData
  media: Medias
}

export interface OrderResponseData {
  order: Order
}

export interface OrderResponse {
  data: OrderResponseData
}

export interface OrderResponseData {
  order: Order
}


export interface Salesman {
  id: number
  companyId: number
  firstName: string
  lastName: string
  username: string
  pin: number
  email: string
  password: string
  role: Role
  roleId: number
  passwordRecoveryToken: any
  passwordRecoveryTokenCreatedAt: string
  emailVerified: boolean
  emailVerificationToken: any
  hasChildren: any
  lastLogin: any
  createdAt: string
  updatedAt: string
  deletedAt: any
  preferences: any
  customer: any
}

export interface Role {
  id: number
  name: string
  slug: any
  description: any
  isShared: boolean
  isAssignedToAll: boolean
  status: number
  createdBy: any
  createdById: any
  createdAt: string
  updatedAt: string
  deletedAt: any
}

export interface Booker {
  id: number
  companyId: number
  firstName: string
  lastName: string
  username: string
  pin: number
  email: string
  password: string
  role: Role
  roleId: number
  passwordRecoveryToken: any
  passwordRecoveryTokenCreatedAt: string
  emailVerified: boolean
  emailVerificationToken: any
  hasChildren: any
  lastLogin: any
  createdAt: string
  updatedAt: string
  deletedAt: any
  preferences: any
  customer: any
}

export interface StoreManager {
  id: number
  companyId: number
  firstName: string
  lastName: string
  username: string
  pin: number
  email: string
  password: string
  role: Role
  roleId: number
  passwordRecoveryToken: any
  passwordRecoveryTokenCreatedAt: string
  emailVerified: boolean
  emailVerificationToken: any
  hasChildren: any
  lastLogin: any
  createdAt: string
  updatedAt: string
  deletedAt: any
  preferences: any
  customer: any
}


export interface OrderStatusFieldOption {
  id: number
  fieldOptionType: any
  fieldOptionTypeId: number
  name: string
  shortName: string
  description: string
  sortOrder: number
  fieldOptionDataType: number
  createdAt: string
  updatedAt: string
}

export interface OrderProduct {
  product: Product;
  productId: number;
  quantity: number;
  price?: number;
  discount?: number;
  discountPercentage?: number;
  tax?: number;
  total?: number;
  subTotal?: number;
  productCode?: any;
  productName?: string;
  orderId?: number;
  unitPrice?: number;
}

export interface InvoicePayment {
  tendered?: string,
  amount?: number,
  change?: number,
  paymentTypeId?: number,
  pointsRedeemed?: number,
  paymentType?: string
}

export interface IUpdateOrderProduct {
  orderId: number,
  productId: number,
  quantity: number,
  unitPrice: number,
  discount: number
}

export interface ProductPaginate {
  data: Product[]
  pageNumber: number
  pageSize: number
  pages: number
  total: number
  previousPage: any
  nextPage: any
}

export interface Groups {
  id: number;
  company?: any;
  companyId: number;
  name: string;
  numberOfCategories?: number;
  numberOfProducts?: number;
  description: string;
  image: Blob;
  uri: any;
  isDefault: boolean;
  createdAt: Date;
  updatedAt: Date;
  categories?: any;
}

export interface GroupsPaginate {
  data: Groups[];
  pageNumber: number;
  pageSize: number;
  pages: number;
  total: number;
  previousPage?: any;
  nextPage?: any;
}

export interface CategoriesPaginate {
  data: Category[]
  pageNumber: number
  pageSize: number
  pages: number
  total: number
  previousPage: any
  nextPage: any
}

export interface Category {
  id: number
  company: any
  companyId: number
  group: Groups
  groupId: number
  catalogId: number
  name: string
  description: string
  productsCount?: number
  createdAt: string
  updatedAt: string
  products: any,
  loyaltyPoints?: number
  image: Blob
  uri: any
  isDefault: boolean
}

export interface Product {
  thumbnailUri: any
  productImages: any
  id: number
  name: string
  code: string
  type: number
  company: any
  companyId: number
  description: any
  longDescription: any
  group: Groups
  groupId: number
  category: Category
  categoryId: number
  supplier: any
  supplierId: number
  groupName: string
  categoryName: string
  ingredients: any
  manufacturerName: any
  sku: any
  json: any
  retailPrice: number
  purchasePrice: number
  wholeSalePrice: number
  tradePrice: number
  vatPercentage: number
  vatAmount: number
  discountPrice: number
  minQuantity: number
  maxQuantity: number
  reorderQuantity: number
  isDiscounted: boolean
  openPrice: boolean
  outOfStock: boolean
  expirable: boolean
  stockable: boolean
  weighable: boolean
  isActive: boolean
  createdAt: string
  updatedAt: string
  invoiceProducts: any
  orderProducts: any
  barcodes: any
  loyaltyFactor?: number;
  loyaltyFactorOverwrite?: boolean;
  btnDesign?: any;
  productName: string;
  product: Product;
  quantity: number;
  productId: number;
  subTotal: number;
  total: number;
  links: any[]
}

export interface Checkout {
  link: string
  paymentId: string
}

export interface PaymentRespons {
  success: boolean
  message: string
  actualResponse: ActualResponse
}

export interface ActualResponse { }

export interface IProductsResponse {
  data: IProducts[]
  pageNumber: number
  pageSize: number
  pages: number
  total: number
  previousPage: any
  nextPage: any
}

export interface IProducts {
  id: number
  name: string
  code: string
  type: number
  company: any
  companyId: number
  description: string
  longDescription?: string
  groupId: number
  categoryId: number
  supplier: any
  supplierId: number
  groupName: string
  categoryName: string
  ingredients?: string
  manufacturerName: any
  sku?: string
  json?: string
  retailPrice: number
  purchasePrice?: number
  wholeSalePrice?: number
  tradePrice: number
  vatPercentage: number
  vatAmount: number
  discountPrice?: number
  loyaltyFactor?: number
  loyaltyFactorOverwrite?: boolean
  minQuantity: number
  maxQuantity: number
  reorderQuantity: number
  isDiscounted: boolean
  openPrice: boolean
  outOfStock: boolean
  expirable: boolean
  stockable: boolean
  weighable: boolean
  isActive: boolean
  hasChildren: any
  createdAt: string
  updatedAt: string
  deletedAt: any
  media: Media[]
  productModifiers: any
  productTranslation: any[]
  productMetaData: any
  productImages: any[]
  masterStock: number
  barcodeWeight: number
  barcodePriceValue: number,
  quantity: number,
  links: Links[]
}

export interface Links {
  key: string
  value: string
}


export interface Media {
  id?: number
  mediaDrive?: MediaDrive
  mediaId?: number
  url?: any
}

export interface MediaDrive {
  id: number
  uuid: string
  fileName: string
  media: string
  mediaSize: number
  mediaExtension: string
  createdAt: string
  deletedAt: any
  updatedAt: string
}

export interface CustomerAddress {
  id: number
  name: string
  customer: any
  customerId: number
  mapCode1: string
  mapCode2: string
  building: string
  flat: string
  street: string
  postCode: string
  area: string
  city: string
  country: string
  note: string
  isDefaultAddress: boolean
  createdAt: string
  updatedAt: string,
  mobile: string,
  address_2: string
}

export interface RemoveAllProductPaload {
  orderId: number;
}

export const COUNTRIES = [
  { name: "Albania", code: "AL" },
  { name: "Åland Islands", code: "AX" },
  // { name: "Algeria", code: "DZ" },
  // { name: "American Samoa", code: "AS" },
  { name: "Andorra", code: "AD" },
  // { name: "Angola", code: "AO" },
  // { name: "Anguilla", code: "AI" },
  // { name: "Antarctica", code: "AQ" },
  { name: "Antigua and Barbuda", code: "AG" },
  { name: "Argentina", code: "AR" },
  { name: "Armenia", code: "AM" },
  { name: "Aruba", code: "AW" },
  { name: "Australia", code: "AU" },
  { name: "Austria", code: "AT" },
  { name: "Azerbaijan", code: "AZ" },
  { name: "Bahamas", code: "BS" },
  { name: "Bahrain", code: "BH" },
  // { name: "Bangladesh", code: "BD" },
  { name: "Barbados", code: "BB" },
  { name: "Belgium", code: "BE" },
  // { name: "Belize", code: "BZ" },
  // { name: "Benin", code: "BJ" },
  { name: "Bermuda", code: "BM" },
  // { name: "Bhutan", code: "BT" },
  // { name: "Bolivia (Plurinational State of)", code: "BO" },
  // { name: "Bonaire, Sint Eustatius and Saba", code: "BQ" },
  { name: "Bosnia and Herzegovina", code: "BA" },
  { name: "Botswana", code: "BW" },
  { name: "Bouvet Island", code: "BV" },
  { name: "Brazil", code: "BR" },
  { name: "British Indian Ocean Territory", code: "IO" },
  { name: "Brunei Darussalam", code: "BN" },
  { name: "Bulgaria", code: "BG" },
  // { name: "Burkina Faso", code: "BF" },
  // { name: "Burundi", code: "BI" },
  // { name: "Cabo Verde", code: "CV" },
  // { name: "Cambodia", code: "KH" },
  // { name: "Cameroon", code: "CM" },
  { name: "Canada", code: "CA" },
  { name: "Cayman Islands", code: "KY" },
  // { name: "Central African Republic", code: "CF" },
  // { name: "Chad", code: "TD" },
  { name: "Chile", code: "CL" },
  { name: "China", code: "CN" },
  { name: "Christmas Island", code: "CX" },
  { name: "Cocos (Keeling) Islands", code: "CC" },
  { name: "Colombia", code: "CO" },
  { name: "Comoros", code: "KM" },
  // { name: "Congo (the Democratic Republic of the)", code: "CD" },
  // { name: "Congo", code: "CG" },
  { name: "Cook Islands", code: "CK" },
  { name: "Costa Rica", code: "CR" },
  { name: "Croatia", code: "HR" },
  // { name: "Curaçao", code: "CW" },
  { name: "Cyprus", code: "CY" },
  { name: "Czechia", code: "CZ" },
  // { name: "Côte d'Ivoire", code: "CI" },
  { name: "Denmark", code: "DK" },
  // { name: "Djibouti", code: "DJ" },
  // { name: "Dominica", code: "DM" },
  { name: "Dominican Republic", code: "DO" },
  { name: "Ecuador", code: "EC" },
  { name: "Egypt", code: "EG" },
  { name: "El Salvador", code: "SV" },
  { name: "Equatorial Guinea", code: "GQ" },
  // { name: "Eritrea", code: "ER" },
  { name: "Estonia", code: "EE" },
  // { name: "Eswatini", code: "SZ" },
  // { name: "Ethiopia", code: "ET" },
  { name: "Falkland Islands [Malvinas]", code: "FK" },
  { name: "Faroe Islands", code: "FO" },
  { name: "Fiji", code: "FJ" },
  { name: "Finland", code: "FI" },
  { name: "France", code: "FR" },
  // { name: "French Guiana", code: "GF" },
  { name: "French Polynesia", code: "PF" },
  // { name: "French Southern Territories", code: "TF" },
  // { name: "Gabon", code: "GA" },
  // { name: "Gambia", code: "GM" },
  { name: "Georgia", code: "GE" },
  { name: "Germany", code: "DE" },
  // { name: "Ghana", code: "GH" },
  { name: "Gibraltar", code: "GI" },
  { name: "Greece", code: "GR" },
  { name: "Greenland", code: "GL" },
  // { name: "Grenada", code: "GD" },
  // { name: "Guadeloupe", code: "GP" },
  // { name: "Guam", code: "GU" },
  // { name: "Guatemala", code: "GT" },
  { name: "Guernsey", code: "GG" },
  // { name: "Guinea", code: "GN" },
  // { name: "Guinea-Bissau", code: "GW" },
  // { name: "Guyana", code: "GY" },
  // { name: "Haiti", code: "HT" },
  // { name: "Heard Island and McDonald Islands", code: "HM" },
  { name: "Holy See", code: "VA" },
  // { name: "Honduras", code: "HN" },
  { name: "Hong Kong", code: "HK" },
  { name: "Hungary", code: "HU" },
  { name: "Iceland", code: "IS" },
  { name: "India", code: "IN" },
  { name: "Indonesia", code: "ID" },
  { name: "Ireland", code: "IE" },
  { name: "Isle of Man", code: "IM" },
  { name: "Israel", code: "IL" },
  { name: "Italy", code: "IT" },
  { name: "Jamaica", code: "JM" },
  { name: "Japan", code: "JP" },
  { name: "Jersey", code: "JE" },
  { name: "Jordan", code: "JO" },
  { name: "Kazakhstan", code: "KZ" },
  { name: "Kenya", code: "KE" },
  { name: "Kiribati", code: "KI" },
  { name: "Korea (the Republic of)", code: "KR" },
  { name: "Kuwait", code: "KW" },
  { name: "Kyrgyzstan", code: "KG" },
  { name: "Lao People's Democratic Republic", code: "LA" },
  { name: "Latvia", code: "LV" },
  // { name: "Lebanon", code: "LB" },
  { name: "Lesotho", code: "LS" },
  // { name: "Liberia", code: "LR" },
  { name: "Libya", code: "LY" },
  { name: "Liechtenstein", code: "LI" },
  { name: "Lithuania", code: "LT" },
  { name: "Luxembourg", code: "LU" },
  { name: "Macao", code: "MO" },
  { name: "Madagascar", code: "MG" },
  // { name: "Malawi", code: "MW" },
  { name: "Malaysia", code: "MY" },
  { name: "Maldives", code: "MV" },
  // { name: "Mali", code: "ML" },
  { name: "Malta", code: "MT" },
  // { name: "Marshall Islands", code: "MH" },
  // { name: "Martinique", code: "MQ" },
  // { name: "Mauritania", code: "MR" },
  // { name: "Mauritius", code: "MU" },
  // { name: "Mayotte", code: "YT" },
  { name: "Mexico", code: "MX" },
  // { name: "Micronesia (Federated States of)", code: "FM" },
  { name: "Moldova (the Republic of)", code: "MD" },
  { name: "Monaco", code: "MC" },
  // { name: "Mongolia", code: "MN" },
  { name: "Montenegro", code: "ME" },
  // { name: "Montserrat", code: "MS" },
  // { name: "Morocco", code: "MA" },
  // { name: "Mozambique", code: "MZ" },
  // { name: "Myanmar", code: "MM" },
  { name: "Namibia", code: "NA" },
  { name: "Nauru", code: "NR" },
  // { name: "Nepal", code: "NP" },
  { name: "Netherlands", code: "NL" },
  { name: "New Caledonia", code: "NC" },
  { name: "New Zealand", code: "NZ" },
  // { name: "Nicaragua", code: "NI" },
  // { name: "Niger", code: "NE" },
  // { name: "Nigeria", code: "NG" },
  { name: "Niue", code: "NU" },
  { name: "Norfolk Island", code: "NF" },
  // { name: "Northern Mariana Islands", code: "MP" },
  { name: "Norway", code: "NO" },
  // { name: "Oman", code: "OM" },
  // { name: "Pakistan", code: "PK" },
  { name: "Palau", code: "PW" },
  // { name: "Palestine, State of", code: "PS" },
  { name: "Panama", code: "PA" },
  { name: "Papua New Guinea", code: "PG" },
  // { name: "Paraguay", code: "PY" },
  { name: "Peru", code: "PE" },
  { name: "Philippines", code: "PH" },
  { name: "Pitcairn", code: "PN" },
  { name: "Poland", code: "PL" },
  { name: "Portugal", code: "PT" },
  { name: "Puerto Rico", code: "PR" },
  { name: "Qatar", code: "QA" },
  { name: "Republic of North Macedonia", code: "MK" },
  { name: "Romania", code: "RO" },
  // { name: "Rwanda", code: "RW" },
  { name: "Réunion", code: "RE" },
  { name: "Saint Barthélemy", code: "BL" },
  { name: "Saint Helena, Ascension and Tristan da Cunha", code: "SH" },
  { name: "Saint Kitts and Nevis", code: "KN" },
  { name: "Saint Lucia", code: "LC" },
  { name: "Saint Martin (French part)", code: "MF" },
  { name: "Saint Pierre and Miquelon", code: "PM" },
  { name: "Saint Vincent and the Grenadines", code: "VC" },
  { name: "Samoa", code: "WS" },
  { name: "San Marino", code: "SM" },
  { name: "Sao Tome and Principe", code: "ST" },
  { name: "Saudi Arabia", code: "SA" },
  { name: "Senegal", code: "SN" },
  { name: "Serbia", code: "RS" },
  { name: "Seychelles", code: "SC" },
  { name: "Sierra Leone", code: "SL" },
  { name: "Singapore", code: "SG" },
  { name: "Sint Maarten (Dutch part)", code: "SX" },
  { name: "Slovakia", code: "SK" },
  { name: "Slovenia", code: "SI" },
  { name: "Solomon Islands", code: "SB" },
  { name: "Somalia", code: "SO" },
  { name: "South Africa", code: "ZA" },
  { name: "South Georgia and the South Sandwich Islands", code: "GS" },
  { name: "South Sudan", code: "SS" },
  { name: "Spain", code: "ES" },
  { name: "Sri Lanka", code: "LK" },
  { name: "Sudan", code: "SD" },
  { name: "Suriname", code: "SR" },
  { name: "Svalbard and Jan Mayen", code: "SJ" },
  { name: "Sweden", code: "SE" },
  { name: "Switzerland", code: "CH" },
  { name: "Taiwan (Province of China)", code: "TW" },
  { name: "Tajikistan", code: "TJ" },
  { name: "Tanzania, United Republic of", code: "TZ" },
  { name: "Thailand", code: "TH" },
  { name: "Timor-Leste", code: "TL" },
  { name: "Togo", code: "TG" },
  { name: "Tokelau", code: "TK" },
  { name: "Tonga", code: "TO" },
  { name: "Trinidad and Tobago", code: "TT" },
  { name: "Tunisia", code: "TN" },
  { name: "Turkey", code: "TR" },
  { name: "Turkmenistan", code: "TM" },
  { name: "Turks and Caicos Islands", code: "TC" },
  { name: "Tuvalu", code: "TV" },
  { name: "Uganda", code: "UG" },
  { name: "Ukraine", code: "UA" },
  { name: "United Arab Emirates", code: "AE" },
  { name: "United Kingdom of Great Britain and Northern Ireland", code: "GB" },
  { name: "United States Minor Outlying Islands", code: "UM" },
  { name: "United States of America", code: "US" },
  { name: "Uruguay", code: "UY" },
  { name: "Uzbekistan", code: "UZ" },
  { name: "Vanuatu", code: "VU" },
  { name: "Venezuela (Bolivarian Republic of)", code: "VE" },
  { name: "Viet Nam", code: "VN" },
  { name: "Virgin Islands (British)", code: "VG" },
  { name: "Virgin Islands (U.S.)", code: "VI" },
  { name: "Wallis and Futuna", code: "WF" },
  { name: "Western Sahara", code: "EH" },
  { name: "Yemen", code: "YE" },
  { name: "Zambia", code: "ZM" },
  { name: "Zimbabwe", code: "ZW" }
];

export interface MediaLink {
  mediaId?: number
  extension?: string
  fileName?: string
  uuid?: string
  value?: string
  key?: string
}