import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Service } from '../service';
import { CLIENT_RENEG_LIMIT } from 'tls';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-product',
  imports: [CommonModule, RouterLink],
  standalone:true,
  templateUrl: './product.html',
  styleUrl: './product.scss'
})
export class Product {
  productsCatlog:any[] = [];

  constructor(private service:Service){

  }

  ngOnInit(){
    return this.getProducts();
  }

  getProducts(){
    return this.service.getAllProducts().subscribe({
      next:data=>{
        console.log(data)
        this.productsCatlog = data;
      },
      error:err=>{
        console.log(err);
      }
    })
  }
}
