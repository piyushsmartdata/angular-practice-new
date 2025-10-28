import { Component } from '@angular/core';
import { Service } from '../service';
import { CommonModule } from '@angular/common';
import {MatPaginatorModule} from '@angular/material/paginator';


@Component({
  selector: 'app-user',
  imports: [CommonModule,MatPaginatorModule],
  templateUrl: './user.html',
  styleUrl: './user.scss'
})
export class User {
  userData :any[] = [];
  constructor(private service:Service){

  }

  ngOnInit(){
    return this.getUserList();
  }

  getUserList(){
    this.service.getAllUsers().subscribe({
      next:data=>{
        this.userData = data.users
        console.log(this.userData);
      },
      error:err=>{
        console.log(err);
      }
    })
  }
  
}
