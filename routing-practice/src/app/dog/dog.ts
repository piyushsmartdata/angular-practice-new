import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-dog',
  imports: [],
  templateUrl: './dog.html',
  styleUrl: './dog.css'
})
export class Dog {
  name:any;
  age:any;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.queryParams.subscribe(data => {
      this.name = data['name'],
      this.age = data['age']
    });
    
  }
}
