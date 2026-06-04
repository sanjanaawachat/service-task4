import { Component, OnInit } from '@angular/core';
import { TodoService } from '../../services/todo.service';
import { Itodo } from '../../models/Itodo';


@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
  todoArr: Itodo[] = [];
  constructor(private _todoService: TodoService) { }

  ngOnInit(): void {
    this.getalldos();
  }
  getalldos() {
    this._todoService.fetchalltodos()
      .subscribe({
        next: data => {
          this.todoArr = data;
        },
        error: err => {
          console.log(err);

        }
      })

  }


onEditTodo(todo: Itodo) {
  this._todoService.edittodoobj$.next(todo);
}


onRemoveTodo(id:string){
this._todoService.removetodo(id);
}
}