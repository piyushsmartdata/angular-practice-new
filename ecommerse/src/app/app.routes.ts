import { Routes } from '@angular/router';
import { Parent } from './parent/parent';
import { Child1 } from './child1/child1';
import { Child2 } from './child2/child2';

export const routes: Routes = [
    {
        path:'parent',
        component:Parent,
        children:[
            {
                path:'child1',
                component:Child1
            },
            {
                path:'child2/:name/:age',
                component:Child2
            }
        ]
        
    }
];
