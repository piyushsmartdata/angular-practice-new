import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:'insurance',
        loadChildren:()=> import('../app/insurance/insurance-module').then((c)=> c.InsuranceModule)
    }
];
