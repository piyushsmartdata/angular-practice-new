import { Routes } from '@angular/router';
import { Product } from './product/product';
import { Form } from './form/form';

export const routes: Routes = [
    {
        path:'',
        component:Product
    },{
        path:'add-product',
        component:Form
    }
];
