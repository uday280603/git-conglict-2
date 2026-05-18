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
  @Output() emitUpadatedObj: EventEmitter<Itodo> = new EventEmitter<Itodo>();
  isInEditMode: boolean = false;

  constructor() {}
  ngOnChanges(changes: SimpleChanges): void {
    if (!!changes['editObj'].currentValue) {
      this.todoItem.nativeElement.value = this.editObj.todoItem;
      this.isInEditMode = true;
    }
  }

  ngOnInit(): void {}

  onUpdatetodo() {
    let UPDATED_TODO: Itodo = {
      id: this.editObj.id,
      todoItem: this.todoItem.nativeElement.value,
    };

    this.emitUpadatedObj.emit(UPDATED_TODO);
    this.todoItem.nativeElement.value = '';
    this.isInEditMode = false;
  }
}
