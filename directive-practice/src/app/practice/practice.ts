import { Component } from '@angular/core';

@Component({
  selector: 'app-practice',
  imports: [],
  templateUrl: './practice.html',
  styleUrl: './practice.scss'
})
export class Practice {
  grade:number=1| 2| 3;
  onChange(x:number){
    this.grade = x;
  }
}
