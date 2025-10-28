import { Routes } from '@angular/router';
import { Mycomponent } from './mycomponent/mycomponent';
import { Animal } from './animal/animal';
import { Dog } from './dog/dog';
import { Cat } from './cat/cat';

export const routes: Routes = [
    {
        path:'',
        component:Mycomponent
    },
    {
        path:'animal',
        component:Animal,
        children:[
            {
                path:'dog',
                component:Dog
            },
            {
                path:'cat/:id',
                component:Cat
            }
        ]
    }
];
