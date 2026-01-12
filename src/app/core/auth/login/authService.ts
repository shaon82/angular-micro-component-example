import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { ApiRequestEntity } from '../../../shared/helpers/ApiRequestEntity';
import { ApiResponse } from '../../../shared/helpers/ApiResponse';
import { EDU_USERS } from './EDU_USERS';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  protected http = inject(HttpClient);
  public readonly baseUrl: string;

  constructor() {
    this.baseUrl = environment.apiBaseUrl; 
  }

  verifyUserPass(data: any): Observable<ApiResponse<EDU_USERS>> {

    const url = `${this.baseUrl}/Users/verifyUserPass`;
    console.log("data from service:",data)
    return this.http.post<ApiResponse<EDU_USERS>>(url, data);
  }

  

}
