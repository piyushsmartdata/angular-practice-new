import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {
  constructor(private route:Router){

  }
 logOut(){
  localStorage.clear();
  this.route.navigate(['login'])
 }
}
