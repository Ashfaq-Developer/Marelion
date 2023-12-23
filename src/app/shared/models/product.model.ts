import { Category } from "./catgory.model"
import { Group } from "./group.model"

export interface ProductPaginate {
    data: Product[]
    pageNumber: number
    pageSize: number
    pages: number
    total: number
    previousPage: any
    nextPage: string
  }

  export interface Product {
    id: number
    name: string
    code: string
    type: number
    company: any
    companyId: number
    description: string
    longDescription: string
    group: Group
    groupId: number
    category: Category
    categoryId: number
    supplier: Supplier
    supplierId: number
    groupName: string
    categoryName: string
    ingredients: any
    manufacturerName: any
    sku: string
    json: any
    retailPrice: number
    purchasePrice: number
    wholeSalePrice: any
    tradePrice: number
    vatPercentage: number
    vatAmount: any
    discountPrice: any
    loyaltyFactor: number
    loyaltyFactorOverwrite: any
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
    invoiceProducts: any
    orderProducts: any
    barcodes: any
    productModifiers: any
    productTranslation: any
    productMetaData: any
    masterStock: number
    quantity: number
    productImages: ProductImage[],
    productName: string
    subTotal: number
    unitPrice: number,
    productId: number,
    productImage: Blob,
    links: Link[];
    media?: any;
    storeStocks?: StoreStock[]
  }

  export interface StoreStock {
    id: number
    productId: number
    storeId: number
    available: number
    expired: number
    faulty: number
    createdAt: string
    updatedAt: string
  }

  export interface Supplier {
    id: number
    company: any
    companyId: number
    name: string
    phone: any
    mobile: any
    email: any
    address1: any
    address2: any
    postCode: any
    city: any
    country: any
    createdAt: string
    deletedAt: any
    updatedAt: string
    hasChildren: any
  }

  export interface Link {
    key: string
    value: string
  }


  export interface ProductImage {
    id: number
    name: string
    title: string
    productId: number
    image: Blob
    extension: string
    createdAt: string
    updatedAt: string
  }