import { Component, ElementRef, Input, OnInit } from '@angular/core';
import { Itodo } from '../../model/Itodo';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

  @Input() getAlltodos !:Itodo[]; 

  constructor() { }

  ngOnInit(): void {
  }

}
