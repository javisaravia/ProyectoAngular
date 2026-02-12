import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Portfolio } from './pages/portfolio/portfolio';
import { ContactComponent } from './pages/contact/contact';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'portfolio', component: Portfolio },
    { path: 'contacto', component: ContactComponent },
    { path: '**', redirectTo: '' }
];
