import { type Route } from '@angular/router';

/**
 * One lazy route per element, pointing at the `*.preview.ts` in that element's directory.
 * Elements are grouped by category on disk — `overlays/dialog`, `forms/select` — mirroring
 * the sidebar groups in `shared/docs-registry.ts`. Planned elements have a page too; it
 * renders the scaffold notice until they are built.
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
	{ path: 'icon', loadComponent: () => import('./foundations/icon/icon.preview').then((m) => m.IconPreview) },
	{ path: 'sidebar', loadComponent: () => import('./layout/sidebar/sidebar.preview').then((m) => m.SidebarPreview) },
	{
		path: 'accordion',
		loadComponent: () => import('./disclosure/accordion/accordion.preview').then((m) => m.AccordionPreview),
	},
	{
		path: 'collapsible',
		loadComponent: () => import('./disclosure/collapsible/collapsible.preview').then((m) => m.CollapsiblePreview),
	},
	{
		path: 'button-group',
		loadComponent: () => import('./actions/button-group/button-group.preview').then((m) => m.ButtonGroupPreview),
	},
	{ path: 'toggle', loadComponent: () => import('./actions/toggle/toggle.preview').then((m) => m.TogglePreview) },
	{
		path: 'toggle-group',
		loadComponent: () => import('./actions/toggle-group/toggle-group.preview').then((m) => m.ToggleGroupPreview),
	},
	{
		path: 'alert-dialog',
		loadComponent: () => import('./overlays/alert-dialog/alert-dialog.preview').then((m) => m.AlertDialogPreview),
	},
	{
		path: 'confirmation',
		loadComponent: () => import('./overlays/confirmation/confirmation.preview').then((m) => m.ConfirmationPreview),
	},
	{
		path: 'hover-card',
		loadComponent: () => import('./overlays/hover-card/hover-card.preview').then((m) => m.HoverCardPreview),
	},
	{
		path: 'breadcrumb',
		loadComponent: () => import('./navigation/breadcrumb/breadcrumb.preview').then((m) => m.BreadcrumbPreview),
	},
	{
		path: 'command',
		loadComponent: () => import('./navigation/command/command.preview').then((m) => m.CommandPreview),
	},
	{ path: 'menu', loadComponent: () => import('./navigation/menu/menu.preview').then((m) => m.MenuPreview) },
	{
		path: 'pagination',
		loadComponent: () => import('./navigation/pagination/pagination.preview').then((m) => m.PaginationPreview),
	},
	{
		path: 'stepper',
		loadComponent: () => import('./navigation/stepper/stepper.preview').then((m) => m.StepperPreview),
	},
	{ path: 'tabs', loadComponent: () => import('./navigation/tabs/tabs.preview').then((m) => m.TabsPreview) },
	{ path: 'checkbox', loadComponent: () => import('./forms/checkbox/checkbox.preview').then((m) => m.CheckboxPreview) },
	{
		path: 'color-picker',
		loadComponent: () => import('./forms/color-picker/color-picker.preview').then((m) => m.ColorPickerPreview),
	},
	{ path: 'field', loadComponent: () => import('./forms/field/field.preview').then((m) => m.FieldPreview) },
	{
		path: 'form-field',
		loadComponent: () => import('./forms/form-field/form-field.preview').then((m) => m.FormFieldPreview),
	},
	{ path: 'input', loadComponent: () => import('./forms/input/input.preview').then((m) => m.InputPreview) },
	{
		path: 'input-group',
		loadComponent: () => import('./forms/input-group/input-group.preview').then((m) => m.InputGroupPreview),
	},
	{
		path: 'input-otp',
		loadComponent: () => import('./forms/input-otp/input-otp.preview').then((m) => m.InputOtpPreview),
	},
	{ path: 'label', loadComponent: () => import('./forms/label/label.preview').then((m) => m.LabelPreview) },
	{
		path: 'radio-group',
		loadComponent: () => import('./forms/radio-group/radio-group.preview').then((m) => m.RadioGroupPreview),
	},
	{ path: 'select', loadComponent: () => import('./forms/select/select.preview').then((m) => m.SelectPreview) },
	{ path: 'switch', loadComponent: () => import('./forms/switch/switch.preview').then((m) => m.SwitchPreview) },
	{ path: 'textarea', loadComponent: () => import('./forms/textarea/textarea.preview').then((m) => m.TextareaPreview) },
	{
		path: 'calendar',
		loadComponent: () => import('./date-time/calendar/calendar.preview').then((m) => m.CalendarPreview),
	},
	{
		path: 'calendar-systems',
		loadComponent: () =>
			import('./date-time/calendar-systems/calendar-systems.preview').then((m) => m.CalendarSystemsPreview),
	},
	{
		path: 'date-field',
		loadComponent: () => import('./date-time/date-field/date-field.preview').then((m) => m.DateFieldPreview),
	},
	{
		path: 'date-range-picker',
		loadComponent: () =>
			import('./date-time/date-range-picker/date-range-picker.preview').then((m) => m.DateRangePickerPreview),
	},
	{
		path: 'date-picker',
		loadComponent: () => import('./date-time/date-picker/date-picker.preview').then((m) => m.DatePickerPreview),
	},
	{
		path: 'time-picker',
		loadComponent: () => import('./date-time/time-picker/time-picker.preview').then((m) => m.TimePickerPreview),
	},
	{
		path: 'time-range-picker',
		loadComponent: () =>
			import('./date-time/time-range-picker/time-range-picker.preview').then((m) => m.TimeRangePickerPreview),
	},
	{ path: 'avatar', loadComponent: () => import('./data-display/avatar/avatar.preview').then((m) => m.AvatarPreview) },
	{ path: 'badge', loadComponent: () => import('./data-display/badge/badge.preview').then((m) => m.BadgePreview) },
	{ path: 'card', loadComponent: () => import('./data-display/card/card.preview').then((m) => m.CardPreview) },
	{
		path: 'carousel',
		loadComponent: () => import('./data-display/carousel/carousel.preview').then((m) => m.CarouselPreview),
	},
	{ path: 'item', loadComponent: () => import('./data-display/item/item.preview').then((m) => m.ItemPreview) },
	{ path: 'kbd', loadComponent: () => import('./data-display/kbd/kbd.preview').then((m) => m.KbdPreview) },
	{
		path: 'timeline',
		loadComponent: () => import('./data-display/timeline/timeline.preview').then((m) => m.TimelinePreview),
	},
	{ path: 'token', loadComponent: () => import('./data-display/token/token.preview').then((m) => m.TokenPreview) },
	{ path: 'alert', loadComponent: () => import('./feedback/alert/alert.preview').then((m) => m.AlertPreview) },
	{ path: 'empty', loadComponent: () => import('./feedback/empty/empty.preview').then((m) => m.EmptyPreview) },
	{
		path: 'progress',
		loadComponent: () => import('./feedback/progress/progress.preview').then((m) => m.ProgressPreview),
	},
	{
		path: 'text-with-spinner',
		loadComponent: () =>
			import('./feedback/text-with-spinner/text-with-spinner.preview').then((m) => m.TextWithSpinnerPreview),
	},
	{
		path: 'aspect-ratio',
		loadComponent: () => import('./layout/aspect-ratio/aspect-ratio.preview').then((m) => m.AspectRatioPreview),
	},
	{
		path: 'resizable',
		loadComponent: () => import('./layout/resizable/resizable.preview').then((m) => m.ResizablePreview),
	},
	{
		path: 'scroll-area',
		loadComponent: () => import('./layout/scroll-area/scroll-area.preview').then((m) => m.ScrollAreaPreview),
	},
	{
		path: 'separator',
		loadComponent: () => import('./layout/separator/separator.preview').then((m) => m.SeparatorPreview),
	},
	{
		path: 'typography',
		loadComponent: () => import('./foundations/typography/typography.preview').then((m) => m.TypographyPreview),
	},
	{ path: 'utils', loadComponent: () => import('./foundations/utils/utils.preview').then((m) => m.UtilsPreview) },
	{ path: '**', redirectTo: 'overview' },
];
