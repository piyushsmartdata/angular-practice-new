import { Routes } from '@angular/router';
import { User } from './user/user';
import { Practice } from './practice/practice';
import { FormReactive } from './form-reactive/form-reactive';

export const routes: Routes = [
    {
        path:'',
        component:Practice,
        pathMatch:'full'
    },
    {
        path:'user',
        component:User
    },
    {
        path:'form',
        component:FormReactive
    }
];
