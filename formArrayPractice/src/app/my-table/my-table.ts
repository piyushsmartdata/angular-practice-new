import { Component } from '@angular/core';
import { FormsModule } from "@angular/forms";
import { CustomPipePipe } from '../custom-pipe-pipe';

@Component({
  selector: 'app-my-table',
  imports: [FormsModule,CustomPipePipe],
  templateUrl: './my-table.html',
  styleUrl: './my-table.scss'
})
export class MyTable {
  searchtxt:string = "";
  students=[
    {
      name:"Piyush",
      email:"piyushraut23@gmail.com"
    },
    {
      name:"Sahil",
      email:"sahil27@gmail.com"
    }
  ]
}
