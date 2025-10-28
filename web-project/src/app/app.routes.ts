import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:'',
        loadChildren:()=> import('../app/webpage/webpage-module').then((c)=>c.WebpageModule)
    }
];
