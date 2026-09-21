import { computed, Directive, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import {
	BrnAccordion,
	BrnAccordionContent,
	BrnAccordionItem,
	BrnAccordionTrigger,
} from '../../../brain/accordion/brn-accordion';
import { FOCUS_OUTLINE } from '../../../helpers/focus-outline';
import { hlm } from '../../../helpers/hlm';

/** The set. */
@Directive({
	selector: '[hlmAccordion]',
	exportAs: 'hlmAccordion',
	hostDirectives: [
		{
			directive: BrnAccordion,
			inputs: ['type', 'value', 'collapsible', 'disabled'],
			outputs: ['valueChange', 'changed'],
		},
	],
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmAccordion {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm('flex w-full flex-col divide-y divide-pulsar-border-color-subtle', this.userClass()),
	);
}

/** One section. */
@Directive({
	selector: '[hlmAccordionItem]',
	exportAs: 'hlmAccordionItem',
	hostDirectives: [{ directive: BrnAccordionItem, inputs: ['brnAccordionItem: hlmAccordionItem', 'disabled'] }],
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmAccordionItem {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('block', this.userClass()));
}

/**
 * The header button.
 *
 * Wrap it in an `<h3>` (or whatever level fits the page) yourself — the accordion cannot know
 * where it sits in your heading outline, and guessing a level is worse than letting you say.
 */
@Directive({
	selector: 'button[hlmAccordionTrigger]',
	exportAs: 'hlmAccordionTrigger',
	hostDirectives: [BrnAccordionTrigger],
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmAccordionTrigger {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(
			[
				'flex w-full cursor-pointer items-center justify-between gap-2 rounded-pulsar-default',
				'py-3 text-start text-sm font-medium text-pulsar-text-color-default',
				'hover:underline',
				'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
				'[&_[data-chevron]]:shrink-0 [&_[data-chevron]]:transition-transform [&_[data-chevron]]:duration-150',
				'data-[state=open]:[&_[data-chevron]]:rotate-180',
				FOCUS_OUTLINE,
			].join(' '),
			this.userClass(),
		),
	);
}

/** The region. */
@Directive({
	selector: '[hlmAccordionContent]',
	exportAs: 'hlmAccordionContent',
	hostDirectives: [BrnAccordionContent],
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmAccordionContent {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm('pb-3 text-sm text-pulsar-text-color-subtle', this.userClass()),
	);
}
