/**
 * Core type definitions for the test project
 * Convention: Types exported from types/index.ts
 * Convention: Interfaces prefixed with 'I'
 */

// User-related types
export interface IUser {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IUserCreateInput {
  email: string;
  name: string;
}

export interface IUserUpdateInput {
  email?: string;
  name?: string;
}

// Product-related types
export interface IProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  inStock: boolean;
  createdAt: Date;
}

export interface IProductCreateInput {
  name: string;
  description: string;
  price: number;
  inStock?: boolean;
}

// Order-related types
export interface IOrder {
  id: string;
  userId: string;
  items: Array<{ productId: string; quantity: number }>;
  totalAmount: number;
  status: StatusType;
  createdAt: Date;
}

// API response types
export interface IApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface IApiError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}

export interface IPaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

// Common utility types
export type StatusType = 'pending' | 'active' | 'completed' | 'cancelled';

export type SortDirection = 'asc' | 'desc';

export interface ISortOptions {
  field: string;
  direction: SortDirection;
}

export interface IFilterOptions {
  search?: string;
  status?: StatusType;
  startDate?: Date;
  endDate?: Date;
}
