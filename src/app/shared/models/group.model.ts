import { Category } from "./catgory.model"

export interface Group {
    id: number
    company: any
    companyId: number
    name: string
    description: string
    image: any
    createdAt: string
    updatedAt: string
    deletedAt: any
    numberOfCategories: number
    numberOfProducts: number
    hasChildren: any
    _Categories: Category[]
    products: any
}

export interface GroupPaginate {
    data: Group[];
    pageNumber: number
    pageSize: number
    pages: number
    total: number
    previousPage: any
    nextPage: any
}