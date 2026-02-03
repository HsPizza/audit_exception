import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },

  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login').then((m) => m.Login),
  },

  {
    path: 'admin',
    loadComponent: () =>
      import('./core/layout/admin-layout/admin-layout').then((m) => m.AdminLayout),
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/pages/admin/dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'exception-management',
        loadComponent: () =>
          import('./features/pages/admin/exception-management/exception-management').then(
            (m) => m.ExceptionManagement,
          ),
      },
      {
        path: 'initiation-review',
        loadComponent: () =>
          import('./features/pages/admin/initiation-review/initiation-review').then(
            (m) => m.InitiationReview,
          ),
      },
      {
        path: 'exception-monitoring',
        loadComponent: () =>
          import('./features/pages/admin/exception-monitoring/exception-monitoring').then(
            (m) => m.ExceptionMonitoring,
          ),
      },
      {
        path: 'reports',
        loadComponent: () =>
          import('./features/pages/admin/reports/reports').then((m) => m.Reports),
      },
    ],
  },
];
