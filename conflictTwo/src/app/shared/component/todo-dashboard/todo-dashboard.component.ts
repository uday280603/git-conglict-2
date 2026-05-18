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

  constructor() { }

  ngOnInit(): void {
    this.todoArr = todoData
  }

}
