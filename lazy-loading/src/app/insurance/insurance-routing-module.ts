import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { User } from './user/user';
import { Applicants } from './applicants/applicants';

const routes: Routes = [
  {
    path:'user',
    component:User
  },
  {
    path:'applicants',
    component:Applicants
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class InsuranceRoutingModule { }
