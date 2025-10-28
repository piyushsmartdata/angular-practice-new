import { Component } from '@angular/core';
import { C2 } from "../c2/c2";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-c1',
  imports: [C2,CommonModule],
  templateUrl: './c1.html',
  styleUrl: './c1.scss'
})
export class C1 {


  selectedIteam: any = null;

  array1 = [
    {
      name: "Piyush", email: "piyush28@gmail.com"
    },
    {
      name: "Atharva", email: "athrava245@gmail.com"
    }
  ]


  onSelectedItem (data:any){
    this.selectedIteam =  data;
  }


}
