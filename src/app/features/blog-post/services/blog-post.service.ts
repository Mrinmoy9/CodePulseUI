import { Injectable } from '@angular/core';
import { AddBlogPost } from '../models/add-blog-post.model';
import { Observable } from 'rxjs';
import { BlogPost } from '../models/blog-post.model';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { UpdateBlogPost } from '../models/update-blog-post.model';

@Injectable({
  providedIn: 'root'
})
export class BlogPostService {

  constructor(private http :HttpClient) { }

  createBlogPosts (data: AddBlogPost) : Observable<BlogPost>
  {
    return this.http.post<BlogPost>(`${environment.apiBaseUrl}/BlogPosts?addAuth=true`, data);
  }

  getAllBlogPosts() : Observable<BlogPost[]>
  {
    return this.http.get<BlogPost[]>(`${environment.apiBaseUrl}/BlogPosts`);
  }

  getBlogPostById(id: string) : Observable<BlogPost>
  {
    return this.http.get<BlogPost>(`${environment.apiBaseUrl}/BlogPosts/${id}`);
  }

  updateBlogPost(id: string, updatedBlogPost: UpdateBlogPost): Observable<BlogPost> {
    return this.http.put<BlogPost>(`${environment.apiBaseUrl}/BlogPosts/${id}?addAuth=true`, updatedBlogPost);
  }

  deleteBlogPost(id: string): Observable<BlogPost> {
    return this.http.delete<BlogPost>(`${environment.apiBaseUrl}/BlogPosts/${id}?addAuth=true`);
  }
  getBlogPostByUrlHandle(urlHandle: string): Observable<BlogPost> {
    return this.http.get<BlogPost>(`${environment.apiBaseUrl}/BlogPosts/${urlHandle}`);
  }
  
}
