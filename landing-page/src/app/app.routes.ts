import { Routes } from '@angular/router';
import { LandingPg } from './pages/landing-pg/landing-pg';
import { Page1 } from './pages/page1/page1';
import { Page2 } from './pages/page2/page2';

export const routes: Routes = [
    {
        path:'',
        component:LandingPg
    },
    {
        path:'about',
        component:Page1
    },
    {
        path:'contact',
        component:Page2
    },
    {
        path:'dashboard',
        component:LandingPg
    },
    {
        path:'**',
        redirectTo:'',
    },
];
