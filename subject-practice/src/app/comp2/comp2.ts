import { Component } from '@angular/core';
import { Service } from '../service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-comp2',
  imports: [FormsModule],
  standalone:true,
  templateUrl: './comp2.html',
  styleUrl: './comp2.scss'
})
export class Comp2 {
username:any = "comp2"
  constructor(private service:Service){
    this.service.courseName.subscribe((data:any)=>this.username = data)
  }
  onClick(data:any){
    this.service.courseName.next(data.value);
  }
}
