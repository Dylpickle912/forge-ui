import { Component, DestroyRef, Directive, forwardRef, inject, input, numberAttribute, ViewEncapsulation } from '@angular/core';
import { NumberInput } from '@angular/cdk/coercion';
import { BrnDialog } from '../dialog';
import { provideBrnDialogDefaultOptions } from '../dialog/brn-dialog-token';
import { BrnDialogPanel } from '../dialog';
import { provideExposesStateProviderExisting } from '../../helpers/exposes-state';
import { BrnPopover } from '../popover/brn-popover';

/**
 * Headless hover card: a rich preview that opens on hover and focus after a delay.
 *
 * Popover positioning with tooltip triggering. Unlike a tooltip it can hold links and
 * formatting, which is why the delays matter more here — a panel with a link in it that
 * vanishes as you reach for the link is worse than no panel at all.
 *
 * The card owns the timers rather than the trigger, because both the trigger and the panel
 * need to cancel a pending close: the pointer travelling from one to the other leaves the
 * trigger before it arrives at the panel, and whichever it touches next has to call off the
 * close that is already scheduled.
 */
@Component({
	selector: 'brn-hover-card',
	template: '<ng-content />',
	providers: [
		{
			provide: BrnDialog,
			useExisting: forwardRef(() => BrnHoverCard),
		},
		provideBrnDialogDefaultOptions({
			hasBackdrop: false,
			scrollStrategy: 'reposition',
			closeOnOutsidePointerEvents: true,
		}),
	],
	encapsulation: ViewEncapsulation.None,
	exportAs: 'brnHoverCard',
})
export class BrnHoverCard extends BrnPopover {
	/**
	 * Named to match Tooltip rather than reusing the inherited closeDelay, which belongs to
	 * the dialog's close animation and means something else entirely.
	 */
	public readonly showDelay = input<number, NumberInput>(400, { transform: numberAttribute });
	public readonly hideDelay = input<number, NumberInput>(200, { transform: numberAttribute });

	private _openTimer: ReturnType<typeof setTimeout> | undefined;
	private _closeTimer: ReturnType<typeof setTimeout> | undefined;

	constructor() {
		super();
		// DestroyRef rather than ngOnDestroy: the base class does not declare one, so there is
		// nothing to override, and adding a hook here would shadow rather than extend it if a
		// future base ever gained one.
		inject(DestroyRef).onDestroy(() => this.cancelTimers());
	}

	public cancelTimers(): void {
		clearTimeout(this._openTimer);
		clearTimeout(this._closeTimer);
	}

	public scheduleOpen(): void {
		clearTimeout(this._closeTimer);
		if (this.stateComputed() === 'open') return;

		this._openTimer = setTimeout(() => this.open(), this.showDelay());
	}

	/** Focus opens at once: tabbing here is already a commitment, unlike drifting past. */
	public openImmediately(): void {
		this.cancelTimers();
		if (this.stateComputed() !== 'open') this.open();
	}

	public scheduleClose(): void {
		clearTimeout(this._openTimer);
		this._closeTimer = setTimeout(() => this.close(), this.hideDelay());
	}

	/** Called when the pointer lands on the panel, to call off a close already scheduled. */
	public cancelClose(): void {
		clearTimeout(this._closeTimer);
	}
}

/** Opens a {@link BrnHoverCard} on hover or focus. */
@Directive({
	selector: '[brnHoverCardTrigger]',
	exportAs: 'brnHoverCardTrigger',
	host: {
		'[attr.aria-expanded]': 'card()?.stateComputed() === "open" ? "true" : "false"',
		'[attr.data-state]': 'card()?.stateComputed() ?? "closed"',
		'(mouseenter)': 'card()?.scheduleOpen()',
		'(mouseleave)': 'card()?.scheduleClose()',
		'(focusin)': 'card()?.openImmediately()',
		'(focusout)': 'card()?.scheduleClose()',
		'(keydown.escape)': 'card()?.close()',
	},
})
export class BrnHoverCardTrigger {
	public readonly card = input<BrnHoverCard | undefined>(undefined, { alias: 'brnHoverCardTrigger' });
}

/**
 * The card's contents. Structural, so the panel only exists while it is open.
 *
 * Pair it with {@link BrnHoverCardPanel} on the rendered element — as with Menu and Select,
 * a structural directive's host is the `<ng-template>` and cannot carry DOM behaviour.
 */
@Directive({
	selector: '[brnHoverCardContent]',
	exportAs: 'brnHoverCardContent',
	providers: [provideExposesStateProviderExisting(() => BrnHoverCardContent)],
})
export class BrnHoverCardContent<T> extends BrnDialogPanel<T> {}

/**
 * The rendered panel.
 *
 * It keeps the card open while the pointer is on it, which is what makes the contents
 * reachable — without this the card closes the moment the pointer leaves the trigger, and
 * anything inside might as well not be there.
 */
@Directive({
	selector: '[brnHoverCardPanel]',
	exportAs: 'brnHoverCardPanel',
	host: {
		'(mouseenter)': 'card?.cancelClose()',
		'(mouseleave)': 'card?.scheduleClose()',
		'(focusin)': 'card?.cancelClose()',
		'(focusout)': 'card?.scheduleClose()',
	},
})
export class BrnHoverCardPanel {
	protected readonly card = inject(BrnHoverCard, { optional: true });
}
