import { Injectable } from '@angular/core';
import { AddCategoryRequest } from '../models/add-category-request.model';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Category } from '../models/category.model';
import { environment } from '../../../../environments/environment';
import { UpdateCategoryRequest } from '../models/update-category-request.model';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  constructor(private http: HttpClient) { }
  
    addCategory(model: AddCategoryRequest): Observable<Category> {
    return this.http.post<Category>(`${environment.apiBaseUrl}/Categories`, model);
    
  }

    getAllCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${environment.apiBaseUrl}/Categories`);

  }

  getCategoryById(id: string): Observable<Category> {
    return this.http.get<Category>(`${environment.apiBaseUrl}/Categories/${id}`);
  }

  updateCategory(id: string, updateCategoryRequest: UpdateCategoryRequest): Observable<Category> {
    return this.http.put<Category>(`${environment.apiBaseUrl}/Categories/${id}`, updateCategoryRequest);
  }

  deletecategory(id: string): Observable<Category> {
    return this.http.delete<Category>(`${environment.apiBaseUrl}/Categories/${id}`);
  }
}
