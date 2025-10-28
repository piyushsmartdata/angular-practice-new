import { Routes } from '@angular/router';
import { DataB } from './data-b/data-b';
import { BootstrapPract } from './bootstrap-pract/bootstrap-pract';


export const routes: Routes = [
    {
        path:'data',
        component:DataB
    },
    {
        path:'practice',
        component:BootstrapPract
    },
    {
        path:'insurance',
        loadChildren:()=> import('./insurance/insurance-module').then((m)=> m.InsuranceModule)
    }
];
