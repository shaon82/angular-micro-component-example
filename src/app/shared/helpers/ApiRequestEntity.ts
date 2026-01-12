export class ApiRequestEntity {
  userName?: string;
  schoolEiin?: string;
  requestData?: {};

  constructor(init?: Partial<ApiRequestEntity>) {
    Object.assign(this, init);
  }
}
