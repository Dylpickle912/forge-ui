import { computed, Directive, effect, input, untracked } from '@angular/core';
import { injectCustomClassSettable } from '@forge-ui/ore/core';
import { OreDialogOverlay } from '@forge-ui/ore/dialog';
import { frg } from '@forge-ui/frg/utils';
import type { ClassValue } from 'clsx';

export const frgDialogOverlayClass = frg('forge-dialog-overlay');

@Directive({
	selector: '[frgDialogOverlay],frg-dialog-overlay',
	hostDirectives: [OreDialogOverlay],
})
export class FrgDialogOverlay {
	private readonly _classSettable = injectCustomClassSettable({ optional: true, host: true });

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly _computedClass = computed(() => frg(frgDialogOverlayClass, this.userClass()));

	constructor() {
		effect(() => {
			const newClass = this._computedClass();
			untracked(() => this._classSettable?.setClassToCustomElement(newClass));
		});
	}
}
