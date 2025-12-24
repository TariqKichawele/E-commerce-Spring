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
        loadComponent: () => import('./customer/customer.component').then(m => m.CustomerComponent),
        children: [
            {
                path: '',
                loadComponent: () => import('./customer/components/dashboard/dashboard.component').then(m => m.DashboardComponent)
            },
            {
                path: 'dashboard',
                loadComponent: () => import('./customer/components/dashboard/dashboard.component').then(m => m.DashboardComponent)
            },
            {
                path: 'profile',
                loadComponent: () => import('./customer/components/dashboard/dashboard.component').then(m => m.DashboardComponent)
            },
            {
                path: 'cart',
                loadComponent: () => import('./customer/components/dashboard/dashboard.component').then(m => m.DashboardComponent)
            },
            {
                path: 'wishlist',
                loadComponent: () => import('./customer/components/dashboard/dashboard.component').then(m => m.DashboardComponent)
            }
        ]
    },
    {
        path: 'admin',
        loadComponent: () => import('./admin/admin.component').then(m => m.AdminComponent),
        children: [
            {
                path: '',
                loadComponent: () => import('./admin/components/dashboard/dashboard.component').then(m => m.DashboardComponent)
            },
            {
                path: 'dashboard',
                loadComponent: () => import('./admin/components/dashboard/dashboard.component').then(m => m.DashboardComponent)
            },
            {
                path: 'products',
                loadComponent: () => import('./admin/components/dashboard/dashboard.component').then(m => m.DashboardComponent)
            },
            {
                path: 'orders',
                loadComponent: () => import('./admin/components/dashboard/dashboard.component').then(m => m.DashboardComponent)
            },
            {
                path: 'analytics',
                loadComponent: () => import('./admin/components/dashboard/dashboard.component').then(m => m.DashboardComponent)
            },
            {
                path: 'categories',
                loadComponent: () => import('./admin/components/post-category/post-category.component').then(m => m.PostCategoryComponent)
            },
            {
                path: 'post-coupon',
                loadComponent: () => import('./admin/components/dashboard/dashboard.component').then(m => m.DashboardComponent)
            },
            {
                path: 'coupons',
                loadComponent: () => import('./admin/components/dashboard/dashboard.component').then(m => m.DashboardComponent)
            }
        ]
    },
];
