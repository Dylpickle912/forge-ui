import { computed, Directive, effect, input, untracked } from '@angular/core';
import { injectCustomClassSettable } from '../../../helpers/custom-element-class-settable';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

export const hlmDialogOverlayClass = 'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 bg-black/30';

@Directive({
	selector: '[hlmDialogOverlay],hlm-dialog-overlay',
})
export class HlmDialogOverlay {
	private readonly _classSettable = injectCustomClassSettable({
		optional: true,
		host: true
	});

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(
			hlmDialogOverlayClass,
			this.userClass()
		)
	);

	constructor() {
		effect(() => {
			const newClass = this.computedClass();
			untracked(() => this._classSettable?.setClassToCustomElement(newClass));
		});
	}
}
