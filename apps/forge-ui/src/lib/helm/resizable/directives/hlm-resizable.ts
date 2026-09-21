import { computed, Directive, inject, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { BrnResizable, BrnResizableHandle } from '../../../brain/resizable/brn-resizable';
import { FOCUS_OUTLINE } from '../../../helpers/focus-outline';
import { hlm } from '../../../helpers/hlm';

/** The split container. */
@Directive({
	selector: '[hlmResizable]',
	exportAs: 'hlmResizable',
	hostDirectives: [
		{
			directive: BrnResizable,
			inputs: ['orientation', 'size', 'min', 'max', 'keyboardStep'],
			outputs: ['sizeChange', 'resized'],
		},
	],
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmResizable {
	protected readonly resizable = inject(BrnResizable, { self: true });

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(
			'flex w-full',
			this.resizable.isHorizontal() ? 'flex-row' : 'flex-col',
			// While dragging, stop the pointer selecting text across the panels — the usual
			// reason a drag leaves a page full of highlighted content behind it.
			this.resizable.dragging() ? 'select-none' : '',
			this.userClass(),
		),
	);
}

/**
 * The first panel, sized from the split.
 *
 * The second needs no directive: it takes the remaining space with flex-1, so the two cannot
 * disagree about how much there is.
 */
@Directive({
	selector: '[hlmResizablePanel]',
	exportAs: 'hlmResizablePanel',
	host: {
		'[style.flex-basis.%]': 'resizable.size()',
		'[class]': 'computedClass()',
	},
})
export class HlmResizablePanel {
	protected readonly resizable = inject(BrnResizable);

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('min-h-0 min-w-0 shrink-0 overflow-auto', this.userClass()));
}

/**
 * The divider.
 *
 * Its hit area is wider than the line it draws, because a two-pixel target is unusable with a
 * trackpad — the visible rule is one pixel, the graspable strip is several.
 */
@Directive({
	selector: '[hlmResizableHandle]',
	exportAs: 'hlmResizableHandle',
	hostDirectives: [BrnResizableHandle],
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmResizableHandle {
	protected readonly resizable = inject(BrnResizable);

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(
			[
				'relative shrink-0 bg-pulsar-border-color-subtle',
				'hover:bg-pulsar-primary data-[dragging]:bg-pulsar-primary',
				FOCUS_OUTLINE,
			].join(' '),
			this.resizable.isHorizontal()
				? 'w-px cursor-col-resize before:absolute before:inset-y-0 before:-inset-x-1.5 before:content-[""]'
				: 'h-px cursor-row-resize before:absolute before:inset-x-0 before:-inset-y-1.5 before:content-[""]',
			this.userClass(),
		),
	);
}
