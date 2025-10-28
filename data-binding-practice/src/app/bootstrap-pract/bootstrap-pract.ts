import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { InsuranceRoutingModule } from "../insurance/insurance-routing-module";

@Component({
  selector: 'app-bootstrap-pract',
  imports: [InsuranceRoutingModule],
  standalone:true,
  templateUrl: './bootstrap-pract.html',
  styleUrl: './bootstrap-pract.scss'
})
export class BootstrapPract {
 
}
