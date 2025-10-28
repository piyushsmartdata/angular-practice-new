import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'customPipe',
  standalone:true
})
export class CustomPipePipe implements PipeTransform {

  transform(firstName:string,lastName:string): any {
    return firstName+""+lastName+" this is my full name";
  }

}
