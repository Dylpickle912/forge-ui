import { computed, Directive, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import {
	BrnCommand,
	BrnCommandGroup,
	BrnCommandInput,
	BrnCommandItem,
	BrnCommandList,
} from '../../../brain/command/brn-command';
import { hlm } from '../../../helpers/hlm';

/** The palette surface. */
@Directive({
	selector: '[hlmCommand]',
	exportAs: 'hlmCommand',
	hostDirectives: [{ directive: BrnCommand, inputs: ['query'], outputs: ['queryChange', 'selected'] }],
	host: { '[class]': 'computedClass()' },
})
export class HlmCommand {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(
			'flex w-full flex-col overflow-hidden rounded-pulsar-default border border-pulsar-border-color-subtle bg-pulsar-background-color-default',
			this.userClass(),
		),
	);
}

/**
 * The filter box.
 *
 * It has no focus outline of its own: it fills the top of the palette and holds focus the
 * entire time the palette is open, so an outline around it would be permanent decoration
 * rather than an indicator of anything.
 */
@Directive({
	selector: 'input[hlmCommandInput]',
	exportAs: 'hlmCommandInput',
	hostDirectives: [BrnCommandInput],
	host: { '[class]': 'computedClass()' },
})
export class HlmCommandInput {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(
			'w-full border-0 border-b border-pulsar-border-color-subtle bg-transparent px-3 py-2.5 text-sm text-pulsar-text-color-default outline-none placeholder:text-pulsar-text-color-subtle',
			this.userClass(),
		),
	);
}

/** The results list. */
@Directive({
	selector: '[hlmCommandList]',
	exportAs: 'hlmCommandList',
	hostDirectives: [BrnCommandList],
	host: { '[class]': 'computedClass()' },
})
export class HlmCommandList {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm('max-h-64 overflow-y-auto overflow-x-hidden p-1', this.userClass()),
	);
}

/**
 * One command.
 *
 * The highlight is driven by `data-active` rather than `:focus`, because focus never leaves
 * the input — the item is pointed at with aria-activedescendant instead.
 */
@Directive({
	selector: '[hlmCommandItem]',
	exportAs: 'hlmCommandItem',
	hostDirectives: [{ directive: BrnCommandItem, inputs: ['brnCommandItem: hlmCommandItem', 'disabled'], outputs: ['selected'] }],
	host: { '[class]': 'computedClass()' },
})
export class HlmCommandItem {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(
			[
				'flex cursor-pointer items-center gap-2 rounded-pulsar-default px-2 py-1.5 text-sm',
				'text-pulsar-text-color-default',
				'data-[active]:bg-pulsar-primary-background-transparent data-[active]:text-pulsar-primary-text',
				'aria-disabled:pointer-events-none aria-disabled:opacity-50',
			].join(' '),
			this.userClass(),
		),
	);
}

/** A heading over a run of items. */
@Directive({
	selector: '[hlmCommandGroup]',
	exportAs: 'hlmCommandGroup',
	hostDirectives: [BrnCommandGroup],
	host: { '[class]': 'computedClass()' },
})
export class HlmCommandGroup {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('block py-1', this.userClass()));
}

/** The label for a group. */
@Directive({
	selector: '[hlmCommandGroupLabel]',
	exportAs: 'hlmCommandGroupLabel',
	host: { '[class]': 'computedClass()' },
})
export class HlmCommandGroupLabel {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm('px-2 py-1 text-xs font-medium text-pulsar-text-color-subtle', this.userClass()),
	);
}

/** What to show when nothing matches. */
@Directive({
	selector: '[hlmCommandEmpty]',
	exportAs: 'hlmCommandEmpty',
	host: { '[class]': 'computedClass()' },
})
export class HlmCommandEmpty {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm('px-3 py-6 text-center text-sm text-pulsar-text-color-subtle', this.userClass()),
	);
}
