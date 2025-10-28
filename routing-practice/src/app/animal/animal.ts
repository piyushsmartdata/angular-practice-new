import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet,  } from '@angular/router';
import { Cat } from "../cat/cat";

@Component({
  selector: 'app-animal',
  imports: [RouterOutlet, CommonModule, Cat],
  templateUrl: './animal.html',
  styleUrl: './animal.css'
})
export class Animal {
  selectedIteam:any = null;
  msg = "";

  array = [
    {
      name:"Bob",
      age:2
    },
    {
      name:"Maven",
      age:3
    }
  ]

  constructor(private router:Router){

  }

  onSelectedIteam(data:any){
    this.router.navigate([`animal/dog`],{
      queryParams:{name:data?.name,age:data?.age}
    })
  }
}
