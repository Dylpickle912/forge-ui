import { cva, type VariantProps } from 'class-variance-authority';
import { computed, Directive, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { BrnTab } from '../../../brain/tabs/brn-tab';
import { BrnTabList } from '../../../brain/tabs/brn-tab-list';
import { BrnTabPanel } from '../../../brain/tabs/brn-tab-panel';
import { BrnTabs } from '../../../brain/tabs/brn-tabs';
import { FOCUS_OUTLINE } from '../../../helpers/focus-outline';
import { hlm } from '../../../helpers/hlm';

/** The set: lays the strip and the panels out along the chosen axis. */
@Directive({
	selector: '[hlmTabs]',
	exportAs: 'hlmTabs',
	hostDirectives: [
		{
			directive: BrnTabs,
			inputs: ['value', 'activationMode', 'orientation'],
			outputs: ['valueChange', 'changed'],
		},
	],
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmTabs {
	public readonly orientation = input<'horizontal' | 'vertical'>('horizontal');

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm('flex gap-4', this.orientation() === 'vertical' ? 'flex-row' : 'flex-col', this.userClass()),
	);
}

export const tabListVariants = cva('flex gap-1', {
	variants: {
		orientation: {
			horizontal: 'flex-row border-b border-pulsar-border-color-subtle',
			vertical: 'flex-col border-e border-pulsar-border-color-subtle pe-2',
		},
	},
	defaultVariants: {
		orientation: 'horizontal',
	},
});

export type TabListVariants = VariantProps<typeof tabListVariants>;

/** The strip of tabs. */
@Directive({
	selector: '[hlmTabList]',
	exportAs: 'hlmTabList',
	hostDirectives: [BrnTabList],
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmTabList {
	public readonly orientation = input<TabListVariants['orientation']>('horizontal');

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(tabListVariants({ orientation: this.orientation() }), this.userClass()),
	);
}

export const tabVariants = cva(
	[
		'relative inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap',
		'px-3 py-1.5 text-sm font-medium text-pulsar-text-color-subtle',
		'hover:text-pulsar-text-color-default',
		'data-[state=active]:text-pulsar-text-color-strong',
		'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
		// The active marker sits on the element rather than on a moving indicator, so a tab
		// that is scrolled into view is already marked instead of waiting for a transition.
		'after:absolute after:bg-pulsar-primary after:opacity-0 data-[state=active]:after:opacity-100',
		FOCUS_OUTLINE,
	].join(' '),
	{
		variants: {
			orientation: {
				horizontal: 'rounded-t-pulsar-default after:inset-x-0 after:-bottom-px after:h-0.5',
				vertical: 'rounded-s-pulsar-default justify-start after:inset-y-0 after:-end-2 after:w-0.5',
			},
		},
		defaultVariants: {
			orientation: 'horizontal',
		},
	},
);

/** One tab. */
@Directive({
	selector: 'button[hlmTab]',
	exportAs: 'hlmTab',
	hostDirectives: [{ directive: BrnTab, inputs: ['value', 'disabled'] }],
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmTab {
	public readonly orientation = input<TabListVariants['orientation']>('horizontal');

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(tabVariants({ orientation: this.orientation() }), this.userClass()),
	);
}

/** One panel. */
@Directive({
	selector: '[hlmTabPanel]',
	exportAs: 'hlmTabPanel',
	hostDirectives: [{ directive: BrnTabPanel, inputs: ['brnTabPanel: hlmTabPanel'] }],
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmTabPanel {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm('flex-1 text-sm text-pulsar-text-color-default focus-visible:outline-none', this.userClass()),
	);
}
