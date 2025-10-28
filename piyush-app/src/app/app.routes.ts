import { Routes } from '@angular/router';
import { Home } from './webpage/home/home';
import { About } from './webpage/about/about';
import { Contact } from './webpage/contact/contact';
import { Dashboard } from './webpage/dashboard/dashboard';
import { LoginForm } from './webpage/login-form/login-form';

export const routes: Routes = [
    {
        path:'',
        component:Dashboard
    },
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
        component:LoginForm
    }
];
