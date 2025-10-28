import { Component } from '@angular/core';
import { Service } from '../service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-comp3',
  imports: [FormsModule],
  standalone:true,
  templateUrl: './comp3.html',
  styleUrl: './comp3.scss'
})
export class Comp3 {
  username:any = "comp3"
    constructor(private service:Service){
      this.service.courseName.subscribe((data:any)=>this.username = data)
    }
    onClick(data:any){
      this.service.courseName.next(data.value);
    }
}
