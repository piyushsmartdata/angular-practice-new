import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Service {
  public apiUrl = "https://localhost:7272/api/products";
  constructor(private http:HttpClient){
    
  }

  getAllProducts():Observable<any>{
    return this.http.get(this.apiUrl);
  }

  addProduct(payload:any):Observable<any>{
    return this.http.post(`${this.apiUrl}/add-product`, payload);
  }
}
