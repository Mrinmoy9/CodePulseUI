import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { BlogPostService } from '../services/blog-post.service';
import { Observable } from 'rxjs';
import { BlogPost } from '../models/blog-post.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-blogpost-list',
  imports: [RouterModule,CommonModule,FormsModule],
  standalone: true,
  templateUrl: './blogpost-list.component.html',
  styleUrl: './blogpost-list.component.css'
})
export class BlogpostListComponent implements OnInit{


  blogPosts$?: Observable<BlogPost[]> ;
 
  constructor(private blogPostService : BlogPostService) { }

  ngOnInit(): void {
    // No need to subscribe here since blogPosts$ is already an Observable
    this.blogPosts$ = this.blogPostService.getAllBlogPosts();
  }

}
