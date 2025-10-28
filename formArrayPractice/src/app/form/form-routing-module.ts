import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Studentform } from './studentform/studentform';


const routes: Routes = [
  {
    path:'studentform',
    component:Studentform
  },
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FormRoutingModule { }
