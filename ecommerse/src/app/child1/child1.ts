import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-child1',
  imports: [],
  templateUrl: './child1.html',
  styleUrl: './child1.scss'
})
export class Child1 {
  name:any;
  age:any;
  constructor(private route:ActivatedRoute){
    
  }

  ngOnInit(){
    this.route.queryParams.subscribe((data)=>{
      this.name = data['name'],
      this.age = data['age']
    }
    )
  }

}
