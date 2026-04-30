import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'workout',
        loadComponent: () => import('./features/workout/workout-dashboard/workout-dashboard.component').then(m => m.WorkoutDashboardComponent)
    },
    {
        path: '',
        redirectTo: 'workout',
        pathMatch: 'full'
    },
    {
        path: '**',
        redirectTo: 'workout',
        pathMatch: 'full'
    }
];
