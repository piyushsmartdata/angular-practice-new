import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Service {
  courseName = new Subject<any>();
  constructor(){
    
  }
}
