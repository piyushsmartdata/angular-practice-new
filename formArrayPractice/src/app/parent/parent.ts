import { Component } from '@angular/core';
import { FormRoutingModule } from "../form/form-routing-module";
import { Child } from "../child/child";

@Component({
  selector: 'app-parent',
  imports: [FormRoutingModule, Child],
  templateUrl: './parent.html',
  styleUrl: './parent.scss'
})
export class Parent {
 msg = ""
}
