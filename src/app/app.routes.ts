import { Routes } from '@angular/router';
import { UserPageComponent } from './pages/user-page/user-page';

export const routes: Routes = [
    {
        path: 'users',
        component: UserPageComponent,
    },
    {
        path: '**',
        redirectTo: 'users'
    }
];
