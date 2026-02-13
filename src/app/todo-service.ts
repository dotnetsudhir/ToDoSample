import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ToDo } from './todo/todo';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private apiUrl = 'https://jsonplaceholder.typicode.com/todos';

  constructor(private httpClient: HttpClient){}

  getToDos(): Observable<ToDo[]>{
    return this.httpClient.get<ToDo[]>(this.apiUrl);
  }

  addTodo(todo: any){
    return this.httpClient.post<any>('https://jsonplaceholder.typicode.com/todos', todo);
  }
}
