import { HttpClient } from '@angular/common/http';
import { inject, Inject, Injectable } from '@angular/core';
import { API_ENDPOINTS } from '../../config/api-config';
import { Observable } from 'rxjs';
export interface Role {
  id: number;
  name: string;
  description: string;
}
@Injectable({
  providedIn: 'root',
})
export class RoleService {

  private http = inject(HttpClient);
  private apiUrl = API_ENDPOINTS.ROLES;


  getAllRoles(): Observable<Role[]> {
    return this.http.get<Role[]>(this.apiUrl);
  }
}
