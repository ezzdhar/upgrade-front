/* eslint-disable @typescript-eslint/no-explicit-any */

export interface IApiMessage {
  text: string;
  type: number; // 0: Success, 1: Error, 2: Warning, 3: Info
}

export interface IApiResponse<T = any> {
  data: T;
  messages: IApiMessage[];
  message?: string;
  success: boolean;
  statusCode: number;
  errors?: Record<string, string[]>; // For validation errors
  paginate?: any;
}

export interface IApiResponseList<T = any> {
  data: T[];
  messages: IApiMessage[];
  message?: string;
  success: boolean;
  statusCode: number;
  meta?: {
    currentPage: number;
    lastPage: number;
    perPage: number;
    total: number;
  };
}

export interface IApiErrorResponse {
  message: string;
  errors?: Record<string, string[]>;
  messages?: IApiMessage[];
}
