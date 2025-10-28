import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:'user',
        loadChildren:()=> import('../app/pratice/pratice-module').then((c)=> c.PraticeModule)
    }
];
