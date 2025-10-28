import { Component } from '@angular/core';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  isLogin:any = false;

  constructor(private route:Router){

  }
  login(){
     localStorage.setItem('isLogin', 'true');
    this.route.navigate(['/dashboard']);
  }
}
