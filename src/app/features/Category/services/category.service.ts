  import { Injectable } from '@angular/core';
  import { AddCategoryRequest } from '../models/add-category-request.model';
  import { Observable } from 'rxjs';
  import { HttpClient } from '@angular/common/http';
  import { Category } from '../models/category.model';
  import { environment } from '../../../../environments/environment';
  import { UpdateCategoryRequest } from '../models/update-category-request.model';
  import { CookieService } from 'ngx-cookie-service';

  @Injectable({
    providedIn: 'root'
  })
  export class CategoryService {

    constructor(private http: HttpClient,
      private cookieService: CookieService
    ) { }
    
      addCategory(model: AddCategoryRequest): Observable<Category> {
      return this.http.post<Category>(`${environment.apiBaseUrl}/Categories?addAuth=true`, model );
      
    }

      getAllCategories(): Observable<Category[]> {
      return this.http.get<Category[]>(`${environment.apiBaseUrl}/Categories`);

    }

    getCategoryById(id: string): Observable<Category> {
      return this.http.get<Category>(`${environment.apiBaseUrl}/Categories/${id}`);
    }

    updateCategory(id: string, updateCategoryRequest: UpdateCategoryRequest): Observable<Category> {
      return this.http.put<Category>(`${environment.apiBaseUrl}/Categories/${id}?addAuth=true`, 
        updateCategoryRequest);
    }

    deletecategory(id: string): Observable<Category> {
      return this.http.delete<Category>(`${environment.apiBaseUrl}/Categories/${id}?addAuth=true`
        //we'll use interceptor as an better approach for below code
      //  , {
      //   headers :
      // {
      //   'Authorization': this.cookieService.get('Authorization')  
      // }
      // }
      );
    }
  }
