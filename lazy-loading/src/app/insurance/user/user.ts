import { Component, OnChanges, SimpleChanges } from '@angular/core';
import { Getser } from '../../getser';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.scss'
})
export class User {
  /**
   *
   */
  // constructor(private get:Getser) {
   
    
  // }
  myfunction(){
    alert("Button is clicked")
  }

  ngOnChanges(changes:SimpleChanges){
    console.log("Changes detected!");
   
  }

  ngOnInit():void{
    console.log("Component is initialized!");
  }

  ngDoCheck(){
    console.log("Custom Change Detection!");
  }

  ngAfterInit(){
    console.log('Content is initialized')
  }

  ngAfterContentChecked(){
    console.log('Content Checked')
  }

  ngAfterViewInit(){
    console.log("View Initialized")
  }

  ngAfterViewChecked(){
    console.log("View Checked");
  }

  ngOnDestroy(){
    console.log("Component Destroyed")
  }
}
