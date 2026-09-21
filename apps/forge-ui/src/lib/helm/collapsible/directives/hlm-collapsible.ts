import { computed, Directive, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import {
	BrnCollapsible,
	BrnCollapsibleContent,
	BrnCollapsibleTrigger,
} from '../../../brain/collapsible/brn-collapsible';
import { FOCUS_OUTLINE } from '../../../helpers/focus-outline';
import { hlm } from '../../../helpers/hlm';

/** The wrapper holding one trigger and one region. */
@Directive({
	selector: '[hlmCollapsible]',
	exportAs: 'hlmCollapsible',
	hostDirectives: [
		{
			directive: BrnCollapsible,
			inputs: ['open', 'disabled'],
			outputs: ['openChange', 'openChanged'],
		},
	],
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmCollapsible {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('block', this.userClass()));
}

/**
 * The styled trigger.
 *
 * Any descendant marked `[data-chevron]` is rotated as the region opens, so the caret can be
 * an icon, a glyph or an SVG without this directive needing to know which.
 */
@Directive({
	selector: 'button[hlmCollapsibleTrigger]',
	exportAs: 'hlmCollapsibleTrigger',
	hostDirectives: [BrnCollapsibleTrigger],
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmCollapsibleTrigger {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(
			[
				'flex w-full cursor-pointer items-center justify-between gap-2 rounded-pulsar-default',
				'px-3 py-2 text-start text-sm font-medium text-pulsar-text-color-default',
				'hover:bg-pulsar-core-inverse/5',
				'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
				'[&_[data-chevron]]:transition-transform [&_[data-chevron]]:duration-150',
				'data-[state=open]:[&_[data-chevron]]:rotate-180',
				FOCUS_OUTLINE,
			].join(' '),
			this.userClass(),
		),
	);
}

/** The styled region. */
@Directive({
	selector: '[hlmCollapsibleContent]',
	exportAs: 'hlmCollapsibleContent',
	hostDirectives: [BrnCollapsibleContent],
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmCollapsibleContent {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm('px-3 py-2 text-sm text-pulsar-text-color-default', this.userClass()),
	);
}
