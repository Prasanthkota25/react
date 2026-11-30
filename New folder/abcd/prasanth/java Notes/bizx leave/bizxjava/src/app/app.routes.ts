import { Routes } from '@angular/router';
import { ApplyLeaveComponent } from './applyleave/applyleave';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'apply-leave',
    pathMatch: 'full'
  },

  {
    path: 'apply-leave',
    component: ApplyLeaveComponent
  }

];