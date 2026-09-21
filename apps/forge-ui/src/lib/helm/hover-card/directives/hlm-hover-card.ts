import { computed, Directive, effect, ElementRef, inject, input, Renderer2, signal } from '@angular/core';
import { type ClassValue } from 'clsx';
import { BrnHoverCardPanel } from '../../../brain/hover-card/brn-hover-card';
import { injectExposesStateProvider } from '../../../helpers/exposes-state';
import { hlm } from '../../../helpers/hlm';

/**
 * The styled hover card surface.
 *
 * Wider and more padded than a tooltip, because it holds real content — a name, a summary, a
 * link — rather than a single line of label.
 */
@Directive({
	selector: '[hlmHoverCardContent]',
	exportAs: 'hlmHoverCardContent',
	hostDirectives: [BrnHoverCardPanel],
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmHoverCardContent {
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
			'flex w-64 max-w-screen flex-col gap-2 rounded-pulsar-default bg-pulsar-popover-background-color p-4 text-sm text-pulsar-popover-foreground-color shadow-md outline outline-pulsar-border-color-default',
			this.userClass(),
		),
	);
}
