export type TaskStatus = "open" | "completed";

export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  status: TaskStatus;
}

export interface ApiError {
  message: string;
  statusCode: number;
  code?: string;
}

export interface ApiResponse<T> {
  data: T;
  success: true;
}

export interface ApiFailure {
  success: false;
  error: ApiError;
}

export type ApiResult<T> = ApiResponse<T> | ApiFailure;

export interface PaginationState {
  page: number;
  pageSize: number;
  total: number;
}

export interface FilterOption<T> {
  label: string;
  value: T;
}
