import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Getser {
  /**
   *
   */
  constructor(private http : HttpClient) {
    
    
  }
  
  get(dsts:any){
    this.http.post('',dsts).subscribe((response :any)=>{
      return response;
    })
  }
}
