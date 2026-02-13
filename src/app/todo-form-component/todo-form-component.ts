import { Component } from '@angular/core';
import { TodoService } from '../todo-service';


@Component({
  selector: 'app-todo-form-component',
  standalone: false,
  templateUrl: './todo-form-component.html',
  styleUrl: './todo-form-component.css',
})
export class TodoFormComponent {
  title?: string;
  constructor(private todoService: TodoService){
  }

  addToDo(){
    const toDo = {title: this.title, completed: true};
    this.todoService.addTodo(toDo).subscribe(
      () => { console.log('Todo added successfully')
      });
  }
}
