import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CategoryService } from '../services/category.service';
import { Category } from '../models/category.model';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { query } from 'express';


@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [RouterLink,CommonModule,FormsModule],
  templateUrl: './category-list.component.html',
  styleUrl: './category-list.component.css'
})
export class CategoryListComponent implements OnInit {

  //categories : Category[] = [];
  categories$?: Observable<Category[]>;
  totalCount?: number;  
  list : number[] =[];
  pageNumber: number=1;
  pageSize: number=5;

  constructor(private categoryService: CategoryService) {

    
  }
  // ngOnInit(): void {
  //   this.categoryService.getAllCategories().subscribe({
  //     next: (response) => {
  //       this.categories = response;
  //     }
  //   })
  // }
 ngOnInit(): void {

  this.categoryService.getCategoryCount().subscribe({
    next: (value) => {
      this.totalCount= value;
      this.list = new Array(Math.ceil(this.totalCount / this.pageSize));

        this.categories$= this.categoryService.getAllCategories(
          undefined, undefined, undefined, this.pageNumber, this.pageSize );
    }
  })
  
 }

 onSearch(query: string): void {
  this.categories$= this.categoryService.getAllCategories(query);
    
  }

  sort(sortBy : string, sortDirection : string)
  {
   this.categories$= this.categoryService.getAllCategories(undefined, sortBy, sortDirection); 
  }

  getPage(pageNumber: number)
  {
     this.categories$= this.categoryService.getAllCategories(
          undefined, undefined, undefined, pageNumber, this.pageSize );

  }
  getPreviousPage()
  {
    if(this.pageNumber > 1)
    {
      this.pageNumber--;
      this.categories$= this.categoryService.getAllCategories(
        undefined, undefined, undefined, this.pageNumber, this.pageSize );
    }
  }

  getNextPage()
  {
    if(this.pageNumber < this.list.length)
    {
      this.pageNumber++;
      this.categories$= this.categoryService.getAllCategories(
        undefined, undefined, undefined, this.pageNumber, this.pageSize );
    }
  }




}
