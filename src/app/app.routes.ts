import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { ShellLayoutComponent } from './layout/shell-layout/shell-layout.component';

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./features/auth/login/login.component').then((m) => m.LoginComponent) },
  {
    path: '',
    component: ShellLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent),
      },
      {
        path: 'locations',
        loadComponent: () =>
          import('./features/locations/location-list/location-list.component').then(
            (m) => m.LocationListComponent
          ),
      },
      {
        path: 'locations/new',
        loadComponent: () =>
          import('./features/locations/location-create/location-create.component').then(
            (m) => m.LocationCreateComponent
          ),
      },
      {
        path: 'locations/:id',
        loadComponent: () =>
          import('./features/locations/location-detail/location-detail.component').then(
            (m) => m.LocationDetailComponent
          ),
      },
      {
        path: 'locations/:id/edit',
        loadComponent: () =>
          import('./features/locations/location-edit/location-edit.component').then(
            (m) => m.LocationEditComponent
          ),
      },
      {
        path: 'assets',
        loadComponent: () =>
          import('./features/assets/asset-list/asset-list.component').then((m) => m.AssetListComponent),
      },
      {
        path: 'assets/new',
        loadComponent: () =>
          import('./features/assets/asset-create/asset-create.component').then((m) => m.AssetCreateComponent),
      },
      {
        path: 'assets/:id',
        loadComponent: () =>
          import('./features/assets/asset-detail/asset-detail.component').then((m) => m.AssetDetailComponent),
      },
      {
        path: 'assets/:id/edit',
        loadComponent: () =>
          import('./features/assets/asset-edit/asset-edit.component').then((m) => m.AssetEditComponent),
      },
      {
        path: 'stock-taking',
        loadComponent: () =>
          import('./features/stock-taking/stock-taking-list/stock-taking-list.component').then(
            (m) => m.StockTakingListComponent
          ),
      },
      {
        path: 'stock-taking/new',
        loadComponent: () =>
          import('./features/stock-taking/stock-taking-create/stock-taking-create.component').then(
            (m) => m.StockTakingCreateComponent
          ),
      },
      {
        path: 'stock-taking/:id',
        loadComponent: () =>
          import('./features/stock-taking/stock-taking-details/stock-taking-details.component').then(
            (m) => m.StockTakingDetailsComponent
          ),
      },
      {
        path: 'reports/:stockTakingId',
        loadComponent: () =>
          import('./features/reports/inventory-report/inventory-report.component').then(
            (m) => m.InventoryReportComponent
          ),
      },
    ],
  },
  { path: '**', redirectTo: 'dashboard' },
];
