import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { CustomPipePipe } from '../custom-pipe-pipe';

@Component({
  selector: 'app-mycomponent',
  imports: [CommonModule,CustomPipePipe],
  templateUrl: './mycomponent.html',
  styleUrl: './mycomponent.scss'
})
export class Mycomponent {
  description:string="This is Detailed Description about pipes!"
  data = {
    firstName :"piyush",
    lastName:"Raut"
  }
  userData:any[]=[
    {
      name:"Piyush",
      email:"piyushraut67@gmail.com",
      dob:"29-08-2003"
    },
    {
      name:"Aditya",
      email:"aditya2517@gmail.com",
      dob:"19-08-2003"
    },
    {
      name:"Dinesh",
      email:"dinesh236@gmail.com",
      dob:"24-08-2003"
    }
  ]
}
