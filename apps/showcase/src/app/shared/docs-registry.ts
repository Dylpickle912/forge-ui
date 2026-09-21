import { ComponentDoc, DocGroup } from './docs-model';
import { OVERVIEW_DOC } from '../getting-started/overview/overview.api';
import { BUTTON_DOC } from '../actions/button/button.api';
import { DIALOG_DOC } from '../overlays/dialog/dialog.api';
import { SHEET_DOC } from '../overlays/sheet/sheet.api';
import { POPOVER_DOC } from '../overlays/popover/popover.api';
import { TOOLTIP_DOC } from '../overlays/tooltip/tooltip.api';
import { SPINNER_DOC } from '../feedback/spinner/spinner.api';
import { ICON_DOC } from '../foundations/icon/icon.api';
import { SIDEBAR_DOC } from '../layout/sidebar/sidebar.api';
import { ACCORDION_DOC } from '../disclosure/accordion/accordion.api';
import { COLLAPSIBLE_DOC } from '../disclosure/collapsible/collapsible.api';
import { BUTTON_GROUP_DOC } from '../actions/button-group/button-group.api';
import { TOGGLE_DOC } from '../actions/toggle/toggle.api';
import { TOGGLE_GROUP_DOC } from '../actions/toggle-group/toggle-group.api';
import { ALERT_DIALOG_DOC } from '../overlays/alert-dialog/alert-dialog.api';
import { CONFIRMATION_DOC } from '../overlays/confirmation/confirmation.api';
import { HOVER_CARD_DOC } from '../overlays/hover-card/hover-card.api';
import { BREADCRUMB_DOC } from '../navigation/breadcrumb/breadcrumb.api';
import { COMMAND_DOC } from '../navigation/command/command.api';
import { MENU_DOC } from '../navigation/menu/menu.api';
import { PAGINATION_DOC } from '../navigation/pagination/pagination.api';
import { STEPPER_DOC } from '../navigation/stepper/stepper.api';
import { TABS_DOC } from '../navigation/tabs/tabs.api';
import { CHECKBOX_DOC } from '../forms/checkbox/checkbox.api';
import { COLOR_PICKER_DOC } from '../forms/color-picker/color-picker.api';
import { FIELD_DOC } from '../forms/field/field.api';
import { FORM_FIELD_DOC } from '../forms/form-field/form-field.api';
import { INPUT_DOC } from '../forms/input/input.api';
import { INPUT_GROUP_DOC } from '../forms/input-group/input-group.api';
import { INPUT_OTP_DOC } from '../forms/input-otp/input-otp.api';
import { LABEL_DOC } from '../forms/label/label.api';
import { RADIO_GROUP_DOC } from '../forms/radio-group/radio-group.api';
import { SELECT_DOC } from '../forms/select/select.api';
import { SWITCH_DOC } from '../forms/switch/switch.api';
import { TEXTAREA_DOC } from '../forms/textarea/textarea.api';
import { CALENDAR_DOC } from '../date-time/calendar/calendar.api';
import { CALENDAR_SYSTEMS_DOC } from '../date-time/calendar-systems/calendar-systems.api';
import { DATE_FIELD_DOC } from '../date-time/date-field/date-field.api';
import { DATE_PICKER_DOC } from '../date-time/date-picker/date-picker.api';
import { DATE_RANGE_PICKER_DOC } from '../date-time/date-range-picker/date-range-picker.api';
import { TIME_PICKER_DOC } from '../date-time/time-picker/time-picker.api';
import { TIME_RANGE_PICKER_DOC } from '../date-time/time-range-picker/time-range-picker.api';
import { AVATAR_DOC } from '../data-display/avatar/avatar.api';
import { BADGE_DOC } from '../data-display/badge/badge.api';
import { CARD_DOC } from '../data-display/card/card.api';
import { CAROUSEL_DOC } from '../data-display/carousel/carousel.api';
import { ITEM_DOC } from '../data-display/item/item.api';
import { KBD_DOC } from '../data-display/kbd/kbd.api';
import { TIMELINE_DOC } from '../data-display/timeline/timeline.api';
import { TOKEN_DOC } from '../data-display/token/token.api';
import { ALERT_DOC } from '../feedback/alert/alert.api';
import { EMPTY_DOC } from '../feedback/empty/empty.api';
import { PROGRESS_DOC } from '../feedback/progress/progress.api';
import { TEXT_WITH_SPINNER_DOC } from '../feedback/text-with-spinner/text-with-spinner.api';
import { ASPECT_RATIO_DOC } from '../layout/aspect-ratio/aspect-ratio.api';
import { RESIZABLE_DOC } from '../layout/resizable/resizable.api';
import { SCROLL_AREA_DOC } from '../layout/scroll-area/scroll-area.api';
import { SEPARATOR_DOC } from '../layout/separator/separator.api';
import { TYPOGRAPHY_DOC } from '../foundations/typography/typography.api';
import { UTILS_DOC } from '../foundations/utils/utils.api';

/**
 * Navigation wiring for the showcase, and the progress board for the library.
 *
 * Every element gets a page the moment it is planned, so the sidebar doubles as the roadmap:
 * a page's {@link ComponentDoc.status} says whether it is stable, new, in progress, shipped
 * but undocumented, or not implemented at all.
 *
 * Each element owns its docs under `<category>/<element>/`: a `*.api.ts` holding the doc,
 * zero or more `*.example.ts` files, and a `*.preview.ts` page that composes them. This file
 * only stitches those docs into the sidebar, the overview's element index and the prev/next
 * pager.
 *
 * Adding an element means: create `<category>/<element>/` with an api and a preview file,
 * import its doc below, add it to {@link DOC_GROUPS} and point a lazy route at its preview.
 */

export {
	OVERVIEW_DOC,
	BUTTON_DOC,
	DIALOG_DOC,
	SHEET_DOC,
	POPOVER_DOC,
	TOOLTIP_DOC,
	SPINNER_DOC,
	ICON_DOC,
	SIDEBAR_DOC,
	ACCORDION_DOC,
	COLLAPSIBLE_DOC,
	BUTTON_GROUP_DOC,
	TOGGLE_DOC,
	TOGGLE_GROUP_DOC,
	ALERT_DIALOG_DOC,
	CONFIRMATION_DOC,
	HOVER_CARD_DOC,
	BREADCRUMB_DOC,
	COMMAND_DOC,
	MENU_DOC,
	PAGINATION_DOC,
	STEPPER_DOC,
	TABS_DOC,
	CHECKBOX_DOC,
	COLOR_PICKER_DOC,
	FIELD_DOC,
	FORM_FIELD_DOC,
	INPUT_DOC,
	INPUT_GROUP_DOC,
	INPUT_OTP_DOC,
	LABEL_DOC,
	RADIO_GROUP_DOC,
	SELECT_DOC,
	SWITCH_DOC,
	TEXTAREA_DOC,
	CALENDAR_DOC,
	CALENDAR_SYSTEMS_DOC,
	DATE_FIELD_DOC,
	DATE_PICKER_DOC,
	DATE_RANGE_PICKER_DOC,
	TIME_PICKER_DOC,
	TIME_RANGE_PICKER_DOC,
	AVATAR_DOC,
	BADGE_DOC,
	CARD_DOC,
	CAROUSEL_DOC,
	ITEM_DOC,
	KBD_DOC,
	TIMELINE_DOC,
	TOKEN_DOC,
	ALERT_DOC,
	EMPTY_DOC,
	PROGRESS_DOC,
	TEXT_WITH_SPINNER_DOC,
	ASPECT_RATIO_DOC,
	RESIZABLE_DOC,
	SCROLL_AREA_DOC,
	SEPARATOR_DOC,
	TYPOGRAPHY_DOC,
	UTILS_DOC,
};

/** Sidebar sections, in order — one per category directory. Also drives the prev/next pager. */
export const DOC_GROUPS: DocGroup[] = [
	{
		label: 'Getting started',
		items: [OVERVIEW_DOC],
	},
	{
		label: 'Actions',
		items: [BUTTON_DOC, BUTTON_GROUP_DOC, TOGGLE_DOC, TOGGLE_GROUP_DOC],
	},
	{
		label: 'Forms',
		items: [
			CHECKBOX_DOC,
			COLOR_PICKER_DOC,
			FIELD_DOC,
			FORM_FIELD_DOC,
			INPUT_DOC,
			INPUT_GROUP_DOC,
			INPUT_OTP_DOC,
			LABEL_DOC,
			RADIO_GROUP_DOC,
			SELECT_DOC,
			SWITCH_DOC,
			TEXTAREA_DOC,
		],
	},
	{
		label: 'Overlays',
		items: [ALERT_DIALOG_DOC, CONFIRMATION_DOC, DIALOG_DOC, HOVER_CARD_DOC, POPOVER_DOC, SHEET_DOC, TOOLTIP_DOC],
	},
	{
		label: 'Navigation',
		items: [BREADCRUMB_DOC, COMMAND_DOC, MENU_DOC, PAGINATION_DOC, STEPPER_DOC, TABS_DOC],
	},
	{
		label: 'Disclosure',
		items: [ACCORDION_DOC, COLLAPSIBLE_DOC],
	},
	{
		label: 'Data display',
		items: [AVATAR_DOC, BADGE_DOC, CARD_DOC, CAROUSEL_DOC, ITEM_DOC, KBD_DOC, TIMELINE_DOC, TOKEN_DOC],
	},
	{
		label: 'Date & time',
		items: [
			CALENDAR_DOC,
			CALENDAR_SYSTEMS_DOC,
			DATE_FIELD_DOC,
			DATE_PICKER_DOC,
			DATE_RANGE_PICKER_DOC,
			TIME_PICKER_DOC,
			TIME_RANGE_PICKER_DOC,
		],
	},
	{
		label: 'Feedback',
		items: [ALERT_DOC, EMPTY_DOC, PROGRESS_DOC, SPINNER_DOC, TEXT_WITH_SPINNER_DOC],
	},
	{
		label: 'Layout',
		items: [ASPECT_RATIO_DOC, RESIZABLE_DOC, SCROLL_AREA_DOC, SEPARATOR_DOC, SIDEBAR_DOC],
	},
	{
		label: 'Foundations',
		items: [ICON_DOC, TYPOGRAPHY_DOC, UTILS_DOC],
	},
];

/** Flattened reading order — `overview` first, then every element page. */
export const DOC_ORDER: ComponentDoc[] = DOC_GROUPS.flatMap((group) => group.items);

export function docById(id: string): ComponentDoc | undefined {
	return DOC_ORDER.find((doc) => doc.id === id);
}

/** Every element except the overview, for the index on the overview page. */
export const ELEMENT_INDEX: ComponentDoc[] = DOC_ORDER.filter((doc) => doc.id !== 'overview');
