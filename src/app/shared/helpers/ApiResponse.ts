export class ApiResponse<T> {
  Success: boolean = false;
  Message: string = '';
  ResponseData?: T;
  Error: string = '';

  constructor(init?: Partial<ApiResponse<T>>) {
    Object.assign(this, init);
  }
}
