import { cva, type VariantProps } from 'class-variance-authority';
import { computed, Directive, effect, ElementRef, inject, input, Renderer2, signal } from '@angular/core';
import { type ClassValue } from 'clsx';
import { BrnMenuPanel } from '../../../brain/menu/brn-menu-content';
import { BrnMenuItem } from '../../../brain/menu/brn-menu-item';
import { injectExposesStateProvider } from '../../../helpers/exposes-state';
import { FOCUS_OUTLINE } from '../../../helpers/focus-outline';
import { hlm } from '../../../helpers/hlm';

/** The menu surface. Mirrors the popover panel, sized and padded for a list of choices. */
@Directive({
	selector: '[hlmMenuContent]',
	exportAs: 'hlmMenuContent',
	// Carries role="menu" and the key bindings onto the rendered panel; the structural
	// brnMenuContent cannot, since its host is the ng-template.
	hostDirectives: [BrnMenuPanel],
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmMenuContent {
	private readonly _stateProvider = injectExposesStateProvider({ host: true });
	private readonly _renderer = inject(Renderer2);
	private readonly _element = inject(ElementRef);

	public readonly state = this._stateProvider.state ?? signal('closed');

	constructor() {
		effect(() => this._renderer.setAttribute(this._element.nativeElement, 'data-state', this.state()));
	}

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(
			'flex min-w-[10rem] max-w-screen flex-col gap-0.5 overflow-auto rounded-pulsar-default bg-pulsar-popover-background-color p-1 text-pulsar-popover-foreground-color shadow-md outline outline-pulsar-border-color-default',
			this.userClass(),
		),
	);
}

export const menuItemVariants = cva(
	[
		'flex w-full cursor-pointer items-center gap-2 rounded-pulsar-default px-2 py-1.5 text-start text-sm',
		'text-pulsar-popover-foreground-color',
		// The pointer focuses on hover, so one highlight covers both input methods.
		'focus:bg-pulsar-primary-background-transparent focus:text-pulsar-primary-text',
		'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
		FOCUS_OUTLINE,
		// Items are never tabbed to, so the visible focus style does the work; the outline is
		// kept for forced-colors users, where a background change alone is dropped.
		'focus-visible:outline-offset-[-2px]',
	].join(' '),
	{
		variants: {
			color: {
				default: '',
				error: 'text-pulsar-error-text focus:bg-pulsar-error-background-transparent focus:text-pulsar-error-text',
			},
		},
		defaultVariants: {
			color: 'default',
		},
	},
);

export type MenuItemVariants = VariantProps<typeof menuItemVariants>;

/** One choice in the menu. */
@Directive({
	selector: 'button[hlmMenuItem]',
	exportAs: 'hlmMenuItem',
	hostDirectives: [
		{
			directive: BrnMenuItem,
			inputs: ['disabled', 'keepOpen'],
			outputs: ['selected'],
		},
	],
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmMenuItem {
	public readonly color = input<MenuItemVariants['color']>('default');

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(menuItemVariants({ color: this.color() }), this.userClass()),
	);
}

/** A heading over a run of items. */
@Directive({
	selector: '[hlmMenuLabel]',
	exportAs: 'hlmMenuLabel',
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmMenuLabel {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm('px-2 py-1.5 text-xs font-medium text-pulsar-text-color-subtle', this.userClass()),
	);
}

/**
 * A rule between groups of items. Presentational: it is `role="none"` so it does not show up
 * as an item to count through.
 */
@Directive({
	selector: '[hlmMenuSeparator]',
	exportAs: 'hlmMenuSeparator',
	host: {
		role: 'none',
		'[class]': 'computedClass()',
	},
})
export class HlmMenuSeparator {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm('-mx-1 my-1 h-px bg-pulsar-border-color-subtle', this.userClass()),
	);
}

/** The keyboard shortcut shown at the end of an item. */
@Directive({
	selector: '[hlmMenuShortcut]',
	exportAs: 'hlmMenuShortcut',
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmMenuShortcut {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm('ms-auto font-mono text-xs tracking-widest text-pulsar-text-color-subtle', this.userClass()),
	);
}
