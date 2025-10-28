import { Component, EventEmitter, Output } from '@angular/core';


@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.html',
  styleUrl: './child.scss'
})
export class Child {
 @Output() public childEvent = new EventEmitter<string>();
 fireEvent(){
  this.childEvent.emit("Hello from child component")
 }
}
