import { Routes } from '@angular/router';
import { Parent } from './parent/parent';
import { Child } from './child/child';
import { MyTable } from './my-table/my-table';

export const routes: Routes = [
    {
        path:'',
        redirectTo:'form/studentform',
        pathMatch:'full'
    },
    {
        path:'form',
        loadChildren:()=>import('../app/form/form-module').then((c)=> c.FormModule)
    },
    {
        path:'parent',
        component:Parent,
        children:[
            {
                path:'child',
                component:Child
            }
        ]
    },
    {
        path:'table',
        component:MyTable
    }

    
];
