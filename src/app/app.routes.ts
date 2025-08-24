import { Routes } from '@angular/router';
import { HomePage } from './home-page/home-page';


export const routes: Routes = [
      { path: '', component: HomePage, title: 'Home Page' }, // Default route
      // LAZY LOADING EXAMPLE
    //   {
    //     path: '', // Or 'home' if you want a specific path
    //     loadComponent: () => import('./home/home.component').then((m) => m.HomeComponent),
    //   },
      // Add other routes here
     
      
     
    ];