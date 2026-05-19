import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../model/Itodo';
import { todoData } from '../../const/todoData';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {

  todoArr !:Itodo[]; 

  editObjToPatch !: Itodo;

  
  constructor() { }

  ngOnInit(): void {
    this.todoArr = todoData
  }

  getEditObj(editObj : Itodo){
    this.editObjToPatch = editObj;

  }


  getUpdatedObj(upadatedObj : Itodo){
    let GET_INDEX = this.todoArr.findIndex(t =>t.id === upadatedObj.id)
    this.todoArr[GET_INDEX] = upadatedObj;
  }

  getRemoveId(id: number){
    let getIndex = this.todoArr.findIndex(t => t.id === id)
    this.todoArr.splice(getIndex, 1)
  }

  getNewTodo(newObj : Itodo){
    this.todoArr.unshift(newObj)

  }

}
