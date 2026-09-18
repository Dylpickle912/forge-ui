import { computed, Directive, effect, input, untracked } from '@angular/core';
import { injectCustomClassSettable } from '../../../helpers/custom-element-class-settable';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

@Directive({
	selector: '[hlmSheetOverlay],hlm-sheet-overlay',
	host: {
		'[class]': 'computedClass()'
	},
})
export class HlmSheetOverlay {
	private readonly _classSettable = injectCustomClassSettable({
		optional: true,
		host: true,
	});
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm(
		'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 bg-black/30',
		this.userClass()
	));

	constructor() {
		effect(() => {
			const classValue = this.computedClass();
			untracked(() => this._classSettable?.setClassToCustomElement(classValue));
		});
	}
}
