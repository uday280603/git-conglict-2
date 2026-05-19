import { Component, ElementRef, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../../model/Itodo';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

  @Input() getAlltodos !:Itodo[]; 
  @Output() emitRemoveId : EventEmitter<number> = new EventEmitter<number>()
 

  @Output() emitEditObj : EventEmitter<Itodo> = new EventEmitter<Itodo>()

  constructor() { }

  ngOnInit(): void {
  }

  onEdittodo( editObj : Itodo){
    this.emitEditObj.emit(editObj);

  }
    onRemove(id: number){
      console.log(id);
      this.emitRemoveId.emit(id)
      
    }


}
