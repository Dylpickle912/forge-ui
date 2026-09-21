import { computed, Directive, effect, ElementRef, inject, input, Renderer2, signal } from '@angular/core';
import { injectExposesStateProvider } from '../../../helpers/exposes-state';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

@Directive({
	selector: '[hlmPopoverContent]',
	host: {
		'[class]': 'computedClass()',
	}
})
export class HlmPopoverContent {
	private readonly _stateProvider = injectExposesStateProvider({ host: true });
	public state = this._stateProvider.state ?? signal('closed');
	private readonly _renderer = inject(Renderer2);
	private readonly _element = inject(ElementRef);

	constructor() {
		effect(() => {
			this._renderer.setAttribute(this._element.nativeElement, 'data-state', this.state());
		});
	}

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm(
		'flex flex-col h-max max-h-screen bg-pulsar-popover-background-color text-pulsar-popover-foreground-color relative w-72 max-w-screen overflow-auto rounded-pulsar-default p-4 shadow-md outline outline-pulsar-border-color-default',
		this.userClass(),
	));
}
