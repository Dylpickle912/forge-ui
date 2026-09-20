import { type Route } from '@angular/router';

/**
 * One lazy route per documented feature, pointing at the `*.preview.ts` in that feature's
 * directory. Features are grouped by category on disk — `overlays/dialog`, `actions/button` —
 * mirroring the sidebar groups in `shared/docs-registry.ts`.
 */
export const appRoutes: Route[] = [
	{ path: '', pathMatch: 'full', redirectTo: 'overview' },
	{
		path: 'overview',
		loadComponent: () => import('./getting-started/overview/overview.preview').then((m) => m.OverviewPreview),
	},
	{ path: 'button', loadComponent: () => import('./actions/button/button.preview').then((m) => m.ButtonPreview) },
	{ path: 'dialog', loadComponent: () => import('./overlays/dialog/dialog.preview').then((m) => m.DialogPreview) },
	{ path: 'sheet', loadComponent: () => import('./overlays/sheet/sheet.preview').then((m) => m.SheetPreview) },
	{ path: 'popover', loadComponent: () => import('./overlays/popover/popover.preview').then((m) => m.PopoverPreview) },
	{ path: 'tooltip', loadComponent: () => import('./overlays/tooltip/tooltip.preview').then((m) => m.TooltipPreview) },
	{ path: 'spinner', loadComponent: () => import('./feedback/spinner/spinner.preview').then((m) => m.SpinnerPreview) },
	{ path: '**', redirectTo: 'overview' },
];
