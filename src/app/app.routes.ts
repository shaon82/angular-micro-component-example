import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { EmptyLayout } from './layout/EmptyLayout';

import { AllComponentsPage } from './shared/common-components/test-component-page/all-components-page/all-components-page';
import { Login } from './core/auth/login/login';
import { Dashboard } from './features/landing/dashboard/dashboard';
import { StClass } from './pages/edu_class/stclass';
import { AccessGuard } from './auth.guard';
import { Client } from './clientPage/client/client';

export const routes: Routes = [

  // 🔹 Default → Login
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  // 🔹 Login → EMPTY layout
  {
    path: 'home',
    component: Layout,
    children: [
      { path: '', component: StClass }
    ]
  },
  {
    path: 'stclass',
    component: Layout,
    children: [
      { path: '', component: StClass },
    ]
  },

   {
    path: 'home',
    component: Layout,
    canActivate: [AccessGuard],
    children: [
       //{ path: '', component: Home }
    ]
  },


  {
    path: 'home',
    component: Layout,
    children: [
      {path: 'client', component: Client}
    ]
  }
 

];
