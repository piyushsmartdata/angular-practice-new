import { Component } from '@angular/core';
import { Service } from '../service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-comp1',
  imports: [FormsModule],
  standalone:true,
  templateUrl: './comp1.html',
  styleUrl: './comp1.scss'
})
export class Comp1 {
  username:any = "comp1"
  constructor(private service:Service){
    this.service.courseName.subscribe((data:any)=>this.username = data)
  }
  onClick(data:any){
    this.service.courseName.next(data.value);
  }
}
