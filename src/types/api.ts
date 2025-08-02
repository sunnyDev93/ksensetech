import type { Patient } from "./patient";

export interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

export interface ApiResponse {
  data: Patient[];
  pagination: PaginationInfo;
  metadata: {
    timestamp: string;
    version: string;
    requestId: string;
  };
}

export interface ApiError {
  message: string;
  status?: number;
  code?: string;
}