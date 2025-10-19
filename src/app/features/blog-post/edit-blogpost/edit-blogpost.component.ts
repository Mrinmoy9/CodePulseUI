import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable, Subscription } from 'rxjs';
import { BlogPostService } from '../services/blog-post.service';
import { BlogPost } from '../models/blog-post.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MarkdownModule } from 'ngx-markdown';
import { CategoryService } from '../../Category/services/category.service';
import { Category } from '../../Category/models/category.model';
import { UpdateBlogPost } from '../models/update-blog-post.model';
import { Router } from '@angular/router';
import { ImageSelectorComponent } from '../../../shared/components/image-selector/image-selector.component';
import { ImageService } from '../../../shared/components/image-selector/image.service';


@Component({
  selector: 'app-edit-blogpost',
  standalone: true,
  imports: [FormsModule, MarkdownModule, CommonModule,ImageSelectorComponent],
  templateUrl: './edit-blogpost.component.html',
  styleUrl: './edit-blogpost.component.css'
})
export class EditBlogpostComponent implements OnInit, OnDestroy {
  id : string | null= null;
  model? : BlogPost;
  routeSubscription?: Subscription; 
  categories$?: Observable<Category[]>;
  selectedCategories?: string[] ;
  getBlogPostByIdSubscription?: Subscription;
  updateBlogPostSubscription?: Subscription; 
  deleteBlogPostSubscription?: Subscription;
  isImageSelectorVisible : boolean = false;
  imageSelectSubscription?: Subscription;
  

  constructor(private route : ActivatedRoute,
    private blogPostService: BlogPostService,
    private categoryService: CategoryService,
    private router :Router,
    private imageService : ImageService
  ) { }
  

  ngOnInit(): void {
  this.categories$ = this.categoryService.getAllCategories();

  this.routeSubscription = this.route.paramMap.subscribe({
    next: (params) => {
      this.id = params.get('id');

      //Get BlogPost from API
      if (this.id) {
        this.getBlogPostByIdSubscription = this.blogPostService.getBlogPostById(this.id).subscribe({
          next: (response) => {
            this.model = response;
            this.selectedCategories = response.categories.map(x => x.id);
            console.log('Blog post fetched:', this.model);
          }
        });
      }

      this.imageSelectSubscription = this.imageService.onSelectImage().subscribe({
        next: (response) => {
          if (this.model) {
            this.model.featuredImageUrl = response.url;
            this.isImageSelectorVisible = false; // Close the image selector after selection
          }
        }
      }); 
    },

    error: (err) => {
      console.error('Error fetching route parameters:', err);
    }
  });
}

  OnFormSubmit(): void {
    //Convert this model to a request object
    if (this.model && this.id) 
      {
        var UpdateBlogPost: UpdateBlogPost = {
          author: this.model.author,
          content: this.model.content,
          shortDescription: this.model.shortDescription,
          featuredImageUrl: this.model.featuredImageUrl,
          isVisible: this.model.isVisible,
          publishedDate: this.model.publishedDate,
          title: this.model.title,
          urlHandle: this.model.urlHandle,
          categories: this.selectedCategories ?? []
        } ;
        //console.log('Payload:', UpdateBlogPost);
       this.updateBlogPostSubscription= this.blogPostService.updateBlogPost(this.id, UpdateBlogPost).subscribe({
          next: (response) => {
            this.router.navigateByUrl('/admin/blogposts');
            console.log('Blog post updated successfully:', response);
          
          },
          error: (err) => {
            console.error('Error updating blog post:', err);
          }
        });
      }
  }

  OnDelete(): void {
    if (this.id) {
      //call the service to delete the blog post
     this.deleteBlogPostSubscription = this.blogPostService.deleteBlogPost(this.id).subscribe({
        next: (response) => {
          this.router.navigateByUrl('/admin/blogposts');
          console.log('Blogpost deleted successfully:', response);
        },
        error: (err) => {
          console.error('Error deleting blogpost:', err);
        }
      });
    }
  }

  openImageSelector(): void {
    this.isImageSelectorVisible = true;

  }

  closeImageSelector(): void {
    this.isImageSelectorVisible = false;
  }

  ngOnDestroy(): void {
    this.routeSubscription?.unsubscribe();
    this.getBlogPostByIdSubscription?.unsubscribe();
    this.updateBlogPostSubscription?.unsubscribe();
    this.deleteBlogPostSubscription?.unsubscribe();
    this.imageSelectSubscription?.unsubscribe();
  }
}
