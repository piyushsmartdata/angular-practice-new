import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'customPipe'
})
export class CustomPipePipe implements PipeTransform {
  transform(items:any[],searchTxt:string): any[] {
    searchTxt = searchTxt.toLowerCase();
    return items.filter(item=>{
      const matches = item?.name?.includes(searchTxt) || item?.email?.includes(searchTxt);
      return matches;
    })
  }
}
