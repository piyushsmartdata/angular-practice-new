import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-data-b',
  imports: [ReactiveFormsModule,FormsModule,CommonModule],
  templateUrl: './data-b.html',
  styleUrl: './data-b.scss'
})
export class DataB {
  name:string = "";
  userData:any[]=[{
    id:101,
    name:'Ritesh Agarwal',
    founder:'OYO'
  },
  {
    id:102,
    name:"Aman Gupta",
    founder:'Boat'
  },
  {
    id:103,
    name:"Kunal Bahl",
    founder:'SnapDeal'
  }
]

imageUrl :string = 'https://th.bing.com/th/id/R.2a06f4d02a69584c774b28ee70df3f25?rik=XT1MNvVcS44kWg&riu=http%3a%2f%2feskipaper.com%2fimages%2fnature-27.jpg&ehk=LY39AAHbOwiAg9rcwkGtL1FwCVWrT4gYRYD0rAL76dw%3d&risl=&pid=ImgRaw&r=0'

form = new FormGroup({
  name: new FormControl('',[Validators.required,Validators.minLength(5)]),
  email: new FormControl('',[Validators.required, Validators.email])
})

get f(){
  return this.form.controls;
}

submit(){
  if(this.form.invalid){
    this.form.markAllAsTouched();
    return;
  }
  console.log(this.form.value);
}

no:number = 1;

grade(x:number){
  this.no = x;
}
}
