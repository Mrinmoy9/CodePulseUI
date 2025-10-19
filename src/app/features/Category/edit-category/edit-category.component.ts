import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { CategoryService } from '../services/category.service';
import { Category } from '../models/category.model';
import { FormsModule } from '@angular/forms';
import { UpdateCategoryRequest } from '../models/update-category-request.model';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-edit-category',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './edit-category.component.html',
  styleUrl: './edit-category.component.css'
})
export class EditCategoryComponent implements OnInit , OnDestroy {

  id : string | null = null;
  paramsSubscription? : Subscription;
  editCategorySubscription? : Subscription;
  deleteCategorySubscription? : Subscription;

  category? : Category;

  constructor(private route : ActivatedRoute,
    private categoryService: CategoryService ,
    private router :Router
  ) {
    
  }
  
  ngOnInit(): void {
    this.paramsSubscription=this.route.paramMap.subscribe({
      next:  (params) => {
        this.id= params.get('id');

        if (this.id) {
          //get the data from the API for this category
          this.categoryService.getCategoryById(this.id).subscribe({
            next: (response) => {
              this.category = response;
              console.log('Category fetched successfully:', this.category);
            },
            error: (err) => {
              console.error('Error fetching category:', err);
            }
          });
      }
    }
    });
  }

  OnFormSubmit(): void {
   const UpdateCategoryRequest : UpdateCategoryRequest = {
      name: this.category?.name ?? '',
      UrlHandle: this.category?.UrlHandle ?? ''
    };

    //pass this object to the service to update the category

    if (this.id) {
      this.editCategorySubscription=this.categoryService.updateCategory(this.id, UpdateCategoryRequest).subscribe({
        next: (response) => {
          this.router.navigateByUrl('/admin/categories');
          console.log('Category updated successfully:', response);

        },
        error: (err) => {
          console.error('Error updating category:', err);
        }
      });
    }
  }

  OnDelete(): void {
    if (this.id) {
      this.categoryService.deletecategory(this.id).subscribe({
        next: (response) => {
          this.router.navigateByUrl('/admin/categories');
          console.log('Category deleted successfully:', response);
        },
        error: (err) => {
          console.error('Error deleting category:', err);
        }
      });
    }
  }

  

  ngOnDestroy(): void {
    this.paramsSubscription?.unsubscribe();
    this.editCategorySubscription?.unsubscribe();
    this.deleteCategorySubscription?.unsubscribe();
  }



}
