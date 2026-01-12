import {inject} from '@angular/core';
import {Observable} from 'rxjs';
import {HttpClient} from '@angular/common/http';
import { environment } from '../../../environments/environment.prod';



export class ApiService<I> {
  protected http = inject(HttpClient);
  public readonly baseUrl: string;

  constructor(basePath: string) {
    // Ensure baseUrl does not have trailing slash for consistent URL building
    this.baseUrl = environment.apiBaseUrl.replace(/\/+$/, '') + '/' + basePath.replace(/^\/+/, '');
  }

  protected getFullUrl(path: string = ''): string {
    return path ? `${this.baseUrl}/${path}` : this.baseUrl;
  }

  verifyUserPass(data: I): Observable<I> {
    return this.http.post<I>(this.getFullUrl('verifyUserPass'), data);
  }
}
