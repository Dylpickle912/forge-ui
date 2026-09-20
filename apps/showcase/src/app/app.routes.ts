import { type Route } from '@angular/router';

/**
 * One lazy route per documented component. Adding a page means adding a doc to
 * `shared/docs-registry.ts`, a page component under `pages/`, and a line here.
 */
export const appRoutes: Route[] = [
	{ path: '', pathMatch: 'full', redirectTo: 'overview' },
	{ path: 'overview', loadComponent: () => import('./pages/overview-page').then((m) => m.OverviewPage) },
	{ path: 'button', loadComponent: () => import('./pages/button-page').then((m) => m.ButtonPage) },
	{ path: 'dialog', loadComponent: () => import('./pages/dialog-page').then((m) => m.DialogPage) },
	{ path: 'sheet', loadComponent: () => import('./pages/sheet-page').then((m) => m.SheetPage) },
	{ path: 'popover', loadComponent: () => import('./pages/popover-page').then((m) => m.PopoverPage) },
	{ path: 'tooltip', loadComponent: () => import('./pages/tooltip-page').then((m) => m.TooltipPage) },
	{ path: 'spinner', loadComponent: () => import('./pages/spinner-page').then((m) => m.SpinnerPage) },
	{ path: '**', redirectTo: 'overview' },
];
