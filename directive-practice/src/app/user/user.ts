import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Practice } from '../practice/practice';


@Component({
  selector: 'app-user',
  standalone:true,
  imports: [CommonModule,Practice],
  templateUrl: './user.html',
  styleUrl: './user.scss'
})
export class User {
  isLoggedIn:boolean = false;
  onClickLogIn(){
    alert("Login Button is clicked!")
  }

  onClickLogOut(){
    alert("Log Out button is clicked!")
  }

  userData:any[] = [
    {empId:101, userName:"Piyush Raut", age:21},
    {empId:102, userName:"Ritesh Nagtode", age:23},
    {empId:103, userName:"Jayesh Wagh", age:22},
  ]

  isGreen:boolean = true;
  changeColor(){
    console.log("Button is clicked")
    this.isGreen = !this.isGreen;
  }


}
