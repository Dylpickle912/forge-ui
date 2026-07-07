import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: 'div[frgTableContainer]',
	host: { 'data-slot': 'table-container' },
})
export class FrgTableContainer {
	constructor() {
		classes(() => 'forge-table-container');
	}
}

/**
 * Directive to apply Shadcn-like styling to a <table> element.
 */
@Directive({
	selector: 'table[frgTable]',
	host: { 'data-slot': 'table' },
})
export class FrgTable {
	constructor() {
		classes(() => 'forge-table');
	}
}

/**
 * Directive to apply Shadcn-like styling to a <thead> element
 * within an FrgTable context.
 */
@Directive({
	selector: 'thead[frgTHead],thead[frgTableHeader]',
	host: { 'data-slot': 'table-header' },
})
export class FrgTHead {
	constructor() {
		classes(() => 'forge-table-header');
	}
}

/**
 * Directive to apply Shadcn-like styling to a <tbody> element
 * within an FrgTable context.
 */
@Directive({
	selector: 'tbody[frgTBody],tbody[frgTableBody]',
	host: { 'data-slot': 'table-body' },
})
export class FrgTBody {
	constructor() {
		classes(() => 'forge-table-body');
	}
}

/**
 * Directive to apply Shadcn-like styling to a <tfoot> element
 * within an FrgTable context.
 */
@Directive({
	selector: 'tfoot[frgTFoot],tfoot[frgTableFooter]',
	host: { 'data-slot': 'table-footer' },
})
export class FrgTFoot {
	constructor() {
		classes(() => 'forge-table-footer');
	}
}

/**
 * Directive to apply Shadcn-like styling to a <tr> element
 * within an FrgTable context.
 */
@Directive({
	selector: 'tr[frgTr],tr[frgTableRow]',
	host: { 'data-slot': 'table-row' },
})
export class FrgTr {
	constructor() {
		classes(() => 'forge-table-row has-aria-expanded:bg-muted/50');
	}
}

/**
 * Directive to apply Shadcn-like styling to a <th> element
 * within an FrgTable context.
 */
@Directive({
	selector: 'th[frgTh],th[frgTableHead]',
	host: { 'data-slot': 'table-head' },
})
export class FrgTh {
	constructor() {
		classes(() => 'forge-table-head');
	}
}

/**
 * Directive to apply Shadcn-like styling to a <td> element
 * within an FrgTable context.
 */
@Directive({
	selector: 'td[frgTd],td[frgTableCell]',
	host: { 'data-slot': 'table-cell' },
})
export class FrgTd {
	constructor() {
		classes(() => 'forge-table-cell');
	}
}

/**
 * Directive to apply Shadcn-like styling to a <caption> element
 * within an FrgTable context.
 */
@Directive({
	selector: 'caption[frgCaption],caption[frgTableCaption]',
	host: { 'data-slot': 'table-caption' },
})
export class FrgCaption {
	constructor() {
		classes(() => 'forge-table-caption');
	}
}
