import { Component } from '@angular/core';
import { Service } from '../service';
import { Comp1 } from "../comp1/comp1";
import { Comp2 } from "../comp2/comp2";
import { Comp3 } from "../comp3/comp3";

@Component({
  selector: 'app-home',
  imports: [Comp1, Comp2, Comp3],
  templateUrl: './home.html',
  standalone: true,
  styleUrl: './home.scss',
})
export class Home {
  username: string = 'home';
  // constructor(private service: Service) {
  //   this.service.courseName.subscribe((data) => (this.username = data));
  // }
}
