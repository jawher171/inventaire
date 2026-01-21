import { Routes } from '@angular/router';
import { Landing } from './pages/landing/landing';
import { Dashboard } from './pages/dashboard/dashboard';
import { InventoryMovements } from './pages/inventory-movements/inventory-movements';
import { Alerts } from './pages/alerts/alerts';
import { Scan } from './pages/scan/scan';
import { Sites } from './pages/sites/sites';
import { Settings } from './pages/settings/settings';

export const routes: Routes = [
  { path: '', component: Landing },
  { path: 'dashboard', component: Dashboard },
  { path: 'inventory', component: InventoryMovements },
  { path: 'alerts', component: Alerts },
  { path: 'scan', component: Scan },
  { path: 'sites', component: Sites },
  { path: 'settings', component: Settings },
  { path: '**', redirectTo: '' }
];
