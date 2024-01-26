export interface Pagination {
    id: any;
    itemsPerPage: number;
    currentPage: number;
    totalItems: number;
}

export interface PaginationFilter {
    pageSize: number;
    pageNumber: number;
    query?: string;
    sortBy?: string;
    categoryId?: number;
    supplierId?: number;
    groupId?: number;
    filter?: string;
    sortOrder?: string;
}