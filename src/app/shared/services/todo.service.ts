import { Injectable, Injector } from '@angular/core';
import { Itodo } from '../models/Itodo';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
 edittodoobj$ = new Subject<Itodo>();
  todoArr:Itodo[]= [ {
    todoId: '101',
    todoItem: 'Learn Angular Forms'
  },
  {
    todoId: '102',
    todoItem: 'Complete Todo App'
  },
  {
    todoId: '103',
    todoItem: 'Practice TypeScript'
  },
  {
    todoId: '104',
    todoItem: 'Study RxJS'
  },
  {
    todoId: '105',
    todoItem: 'Deploy Angular Project'
  }
];

  constructor(  ) { }
fetchalltodos():Observable<Itodo[]>{
  return of(this.todoArr);
} 
addtodo(todo:Itodo){
this.todoArr.unshift(todo);
}

removetodo(id:string){
let getIndex= this.todoArr.findIndex(t=>t.todoId===id);
this.todoArr.splice(getIndex,1);
}

edittodo(todo:Itodo){
this.edittodo(todo);//editobject
}
updatetodo(updatedobj:Itodo){
let getIndex= this.todoArr.findIndex(t=>t.todoId===updatedobj.todoId);
console.log(getIndex);
this.todoArr[getIndex]=updatedobj;
}
}
