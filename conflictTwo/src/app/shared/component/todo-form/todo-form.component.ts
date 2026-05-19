import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';

import { Itodo } from '../../model/Itodo';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss'],
})
export class TodoFormComponent implements OnInit, OnChanges {

  @Input() editObj!: Itodo;

  @ViewChild('todoItem') todoItem!: ElementRef;

  @Output() emitUpdatedObj: EventEmitter<Itodo> =
    new EventEmitter<Itodo>();

  @Output() emitNewTodoObj: EventEmitter<Itodo> =
    new EventEmitter<Itodo>();

  isInEditMode: boolean = false;

  constructor() { }

  ngOnInit(): void { }

  ngOnChanges(changes: SimpleChanges): void {

    if (
      changes['editObj'] &&
      changes['editObj'].currentValue
    ) {

      this.todoItem.nativeElement.value =
        this.editObj.todoItem;

      this.isInEditMode = true;
    }
  }

  onUpdateTodo() {

    let UPDATED_OBJ: Itodo = {
      id: this.editObj.id,
      todoItem: this.todoItem.nativeElement.value,
    };

    this.emitUpdatedObj.emit(UPDATED_OBJ);

    this.todoItem.nativeElement.value = '';

    this.isInEditMode = false;
  }

  onAddTodo() {
    let val1: string = this.todoItem.nativeElement.value;
    if (val1.length > 0) {
      let NEW_TODO: Itodo = {
        id: new Date().getTime(),
        todoItem: this.todoItem.nativeElement.value,
      };

      this.emitNewTodoObj.emit(NEW_TODO);

      this.todoItem.nativeElement.value = '';

    }


  }
}