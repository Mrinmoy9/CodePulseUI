import { Component, OnDestroy, OnInit } from '@angular/core';
import { AddBlogPost } from '../models/add-blog-post.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { BlogPostService } from '../services/blog-post.service';
import { Router } from '@angular/router';
import { Observable, Subscription } from 'rxjs';
import { MarkdownModule } from 'ngx-markdown';
import { CategoryService } from '../../Category/services/category.service';
import { Category } from '../../Category/models/category.model';
import { ImageSelectorComponent } from '../../../shared/components/image-selector/image-selector.component';
import { ImageService } from '../../../shared/components/image-selector/image.service';

@Component({
  selector: 'app-add-blogpost',
  imports: [FormsModule,CommonModule,MarkdownModule,ImageSelectorComponent],
  templateUrl: './add-blogpost.component.html',
  styleUrl: './add-blogpost.component.css',
  standalone: true
})
export class AddBlogpostComponent implements OnDestroy,OnInit {

  private addBlogPostSubscription? : Subscription;  

  model:AddBlogPost; 

  categories$? : Observable<Category[]>;
  isImageSelectorVisible : boolean = false;
  imageSelectorSubscription : Subscription | undefined; 


  constructor(private blogPostService: BlogPostService,
    private router : Router,
    private categoryService:CategoryService,
    private imageService : ImageService
  ) {
    // Initialize the model with default values
    this.model = {
      title: '',
      shortDescription: '',
      content: '',
      featuredImageUrl: '',
      urlHandle: '',
      author: '',
      isVisible: true,
      publishedDate: new Date(),
      categories: []
    }
  }
  ngOnInit(): void {
    this.categoryService.getAllCategories();
    this.categories$ = this.categoryService.getAllCategories();
    this.imageSelectorSubscription = this.imageService.onSelectImage().subscribe({
      next: (selectedImage) => {
        if (selectedImage) {
          this.model.featuredImageUrl = selectedImage.url;
          this.closeImageSelector();
        }
      }
    })

  }
 
  OnFormSubmit() :void
  {
    console.log('Form submitted with model:', this.model);
    this.blogPostService.createBlogPosts(this.model)
    .subscribe({ 
      next: (response) => {
        this.router.navigateByUrl('/admin/blogposts');
        console.log('Blog post added successfully:', response);
        
      },
      error: (error) => {
        console.error('Error adding blog post:', error);
      }
     })
  }

  openImageSelector(): void {
    this.isImageSelectorVisible = true;

  }

  closeImageSelector(): void {
    this.isImageSelectorVisible = false;
  }

   ngOnDestroy(): void {
    if (this.addBlogPostSubscription) {
      this.addBlogPostSubscription.unsubscribe();
      this.imageSelectorSubscription?.unsubscribe();
    }
  }

}
  