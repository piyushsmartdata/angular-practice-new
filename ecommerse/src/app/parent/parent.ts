import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-parent',
  imports: [],
  templateUrl: './parent.html',
  styleUrl: './parent.scss'
})
export class Parent {
  students = [
    {
      name:"piyush",
      age:21
    },
    {
      name:"sahil",
      age:22
    }
  ]
  constructor(private route:Router){

  }

  onChange(data:any){
    this.route.navigate(['parent/child1'],{
      queryParams:{
        name:data.name,
        age:data.age
      }
    })
  }

  onChangepara(data:any){
    this.route.navigate([`parent/child2/${data.name}/${data.age}`])
  }
}
