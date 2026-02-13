import { Component } from '@angular/core';
import { TodoService } from '../todo-service';
import { ToDo } from '../todo/todo';

@Component({
  selector: 'app-todo-component',
  standalone: false,
  templateUrl: './todo-component.html',
  styleUrl: './todo-component.css',
})
export class TodoComponent {
  todos?: ToDo[];

  constructor(private todoService: TodoService){

  }

  ngOnInit(){
    this.getToDos();
  }  

  getToDos(){
    this.todoService.getToDos().subscribe((data) => {
      this.todos = data;
    })
  }
}
