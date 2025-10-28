import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-child2',
  imports: [],
  templateUrl: './child2.html',
  styleUrl: './child2.scss'
})
export class Child2 {
  name:any;
  age:any
  constructor(private route:ActivatedRoute){

  }

  ngOnInit(){
    this.route.params.subscribe((data)=>{
      this.name = data['name'],
      this.age = data['age']
    })
  }
}
