import { Product } from "./product.model"

export interface CategoryPaginate{
    data: Category[]
    pageNumber: number
    pageSize: number
    pages: number
    total: number
    previousPage: any
    nextPage: string
  }

  export interface Category {
    id: number
    companyId: number
    parentCategoryId: any
    name: string
    description: any
    loyaltyPoints: number
    image: any
    createdAt: string
    deletedAt: any
    updatedAt: string
    productsCount: number
    groupId: number
    products: Product[];
    uri?: string;
    noOfProducts: number;
    _Products: any[];
    _ChildCategories: Category[] | null;
  }