export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  createdAt: string;
}

export interface ApiSuccess<T> {
  success: true;
  data: T;
  message?: string;
}

export interface ApiFailure {
  success: false;
  error: { code: string; message: string; retryable: boolean };
}

export type ApiResult<T> = ApiSuccess<T> | ApiFailure;

export type AsyncState<T> =
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'empty' }
  | { status: 'error'; error: Error };

export function isApiFailure<T>(result: ApiResult<T>): result is ApiFailure {
  return result.success === false;
}
