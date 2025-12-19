import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Component } from '@angular/core';
import { Contact } from './pages/contact/contact';
import { ProductDetail } from './pages/product-details/product-details';

export const routes: Routes = [
       {
        path: '',
        component: Home
    },
    {
        path: 'contact',
        component: Contact
    },
      {
        path: 'product/:id',
        component: ProductDetail
    }

];
