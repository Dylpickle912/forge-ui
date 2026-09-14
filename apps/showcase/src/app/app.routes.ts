import { type Route } from '@angular/router';

export const NAV = [
	{ path: '', title: 'Overview' },
	{ path: 'button', title: 'Button' },
	{ path: 'select', title: 'Select' },
	{ path: 'color-picker', title: 'Color Picker' },
	{ path: 'stepper', title: 'Stepper' },
	{ path: 'confirmation', title: 'Confirmation' },
	{ path: 'theming', title: 'Theming' },
] as const;

export const appRoutes: Route[] = [
	{ path: '', loadComponent: () => import('./pages/home-page').then((m) => m.HomePage) },
	{ path: 'button', loadComponent: () => import('./pages/button-page').then((m) => m.ButtonPage) },
	{ path: 'select', loadComponent: () => import('./pages/select-page').then((m) => m.SelectPage) },
	{ path: 'color-picker', loadComponent: () => import('./pages/color-picker-page').then((m) => m.ColorPickerPage) },
	{ path: 'stepper', loadComponent: () => import('./pages/stepper-page').then((m) => m.StepperPage) },
	{ path: 'confirmation', loadComponent: () => import('./pages/confirmation-page').then((m) => m.ConfirmationPage) },
	{ path: 'theming', loadComponent: () => import('./pages/theming-page').then((m) => m.ThemingPage) },
	{ path: '**', redirectTo: '' },
];
