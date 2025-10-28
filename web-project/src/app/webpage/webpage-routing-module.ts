import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Login } from './login/login';
import { Contact } from './contact/contact';

const routes: Routes = [
  {
    path:'home',
    component:Home
  },
  {
    path:'about',
    component:About
  },
  {
    path:'contact',
    component:Contact
  },
  {
    path:'login',
    component:Login
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class WebpageRoutingModule { }
