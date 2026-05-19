import { Component, ElementRef, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../../model/Itodo';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

  @Input() getAlltodos !:Itodo[]; 

  @Output() emitEditObj : EventEmitter<Itodo> = new EventEmitter<Itodo>()

  constructor() { }

  ngOnInit(): void {
  }

  onEditTodo( editObj : Itodo){
    this.emitEditObj.emit(editObj);

  }

}
