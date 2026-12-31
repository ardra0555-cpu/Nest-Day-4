import { Routes } from '@angular/router';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Home } from './home/home';
import { Products } from './products/products';
import { Single } from './single/single';

export const routes: Routes = [
    {
          path:'', component: Home 
    },
    {
          path:'about', component:About
    },
    {
          path:'contact', component:Contact
    },
    {
          path:'products', component:Products
    },
    {
        path:'product/:id', component:Single 
    }
];


