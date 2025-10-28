import { Component, EventEmitter, Output } from '@angular/core';
import { ActivatedRoute } from '@angular/router';


@Component({
  selector: 'app-cat',
  imports: [],
  templateUrl: './cat.html',
  styleUrl: './cat.css'
})
export class Cat {
  id:any;
 
  // Let's try to understand how to pass the data from child to parent

  @Output() public childEvent = new EventEmitter<string>();

  fireEvent(){
    this.childEvent.emit("Hello I am Tom")
  }

  constructor(private route: ActivatedRoute) {

  }

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id');
    console.log(this.id);
  }

}
