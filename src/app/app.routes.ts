import { Routes } from '@angular/router';
import { CategoryListComponent } from './features/Category/category-list/category-list.component';
import { AddCategoryComponent } from './features/Category/add-category/add-category.component';
import { AppComponent } from './app.component';

import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { EditCategoryComponent } from './features/Category/edit-category/edit-category.component';
import { BlogpostListComponent } from './features/blog-post/blogpost-list/blogpost-list.component';
import { AddBlogpostComponent } from './features/blog-post/add-blogpost/add-blogpost.component';
import { EditBlogpostComponent } from './features/blog-post/edit-blogpost/edit-blogpost.component';
import { HomeComponent } from './features/public/home/home.component';
import { BlogDetailsComponent } from './features/public/blog-details/blog-details.component';
import { LoginComponent } from './features/auth/login/login.component';
import { authGuard } from './features/auth/guard/auth.guard';



export const routes: Routes = [
  // Route for the admin/categories path
  { path: 'login', component: LoginComponent },

  { path: 'admin/categories', component: CategoryListComponent 
     ,canActivate: [authGuard]
  },

  // Redirect empty path to a specific route (update as needed)
  { path: '', component: HomeComponent, pathMatch: 'full' },
  { path: 'blog/:url', component: BlogDetailsComponent },
  {  path: 'admin/categories/add', component: AddCategoryComponent  , 
    canActivate: [authGuard]},
  { path: 'admin/categories/:id', component: EditCategoryComponent , 
    canActivate: [authGuard] },

  {path: 'admin/blogposts', component: BlogpostListComponent  , 
    canActivate: [authGuard]},
  {path: 'admin/blogposts/add', component: AddBlogpostComponent  , 
    canActivate: [authGuard]},
  {path: 'admin/blogposts/:id', component: EditBlogpostComponent  , 
    canActivate: [authGuard]},

 
  
];
