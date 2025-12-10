import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'login',
        loadComponent: () => import('./login/login.component').then(m => m.LoginComponent)
    },
    {
        path: 'signup',
        loadComponent: () => import('./signup/signup.component').then(m => m.SignupComponent)
    },
    {
        path: 'customer',
        loadComponent: () => import('./customer/customer.component').then(m => m.CustomerComponent)
    },
    {
        path: 'admin',
        loadComponent: () => import('./admin/admin.component').then(m => m.AdminComponent)
    },
    {
        path: 'admin/dashboard',
        loadComponent: () => import('./admin/components/dashboard/dashboard.component').then(m => m.DashboardComponent)
    },
    {
        path: 'customer/dashboard',
        loadComponent: () => import('./customer/components/dashboard/dashboard.component').then(m => m.DashboardComponent)
    },
];
