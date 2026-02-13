import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';
import { TodoComponent } from '../todo-component/todo-component';
import { TodoFormComponent } from '../todo-form-component/todo-form-component';
import { FormsModule } from '@angular/forms';

const routes: Routes = [
    {path:'', component:TodoComponent},
    {path:'add', component: TodoFormComponent}
  ];

@NgModule({
  declarations: [TodoComponent, TodoFormComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    FormsModule
  ],
  exports: [
    TodoComponent,
    TodoFormComponent
  ]
})
export class TodoModule { 
  


}
