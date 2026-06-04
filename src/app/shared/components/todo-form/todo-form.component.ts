import { Component, OnInit, ViewChild } from '@angular/core';
import { TodoService } from '../../services/todo.service';
import { Itodo } from '../../models/Itodo';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {
  isInEditmode: boolean = false;
  @ViewChild('todoForm') todoForm!: NgForm;
  constructor(private _todoService: TodoService) { }
  edittodo!: Itodo;

  ngOnInit(): void {
    this.onedittodo();
  }
  onAddTodo() {
    let addOBJ: Itodo = {
      ...this.todoForm.value,
      id: Date.now().toString()
    }
    console.log(addOBJ);
    this._todoService.addtodo(addOBJ);
  }

  removetodo(id: string) {
    this._todoService.removetodo(id);
  }
  onedittodo() {
    this._todoService.edittodoobj$.subscribe({
      next: (data: { [key: string]: any; }) => {

        this.todoForm.form.patchValue(data);

        this.isInEditmode = true;
      }
    });
  }
updatedobj() {

    const updatedobj: Itodo = {
      ...this.todoForm.value,
      todoId: this.edittodo.todoId
    };

    console.log(updatedobj);

    this._todoService.updatetodo(updatedobj);

    this.isInEditmode = false;
    this.todoForm.reset();
  
}
}
