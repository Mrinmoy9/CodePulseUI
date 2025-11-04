  import { Injectable } from '@angular/core';
  import { AddCategoryRequest } from '../models/add-category-request.model';
  import { Observable } from 'rxjs';
  import { HttpClient, HttpParams } from '@angular/common/http';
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

      getAllCategories(query? :string ,sortBy? : string, sortDirection? : string,
        pageNumber?: number, pageSize?: number): Observable<Category[]> {
        let params = new HttpParams();
        if(query)
        {
          params = params.set('query', query);
        }

         if(sortBy)
        {
          params = params.set('sortBy', sortBy);
        }

         if(sortDirection)
        {
          params = params.set('sortDirection', sortDirection);
        }

         if(pageNumber)
        {
          params = params.set('pageNumber', pageNumber);
        }

         if(pageSize)
        {
          params = params.set('pageSize', pageSize);
        }

      return this.http.get<Category[]>(`${environment.apiBaseUrl}/Categories`,{
        params: params
      });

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

      getCategoryCount(): Observable<number> {
      return this.http.get<number>(`${environment.apiBaseUrl}/Categories/count`);
    }
  }
