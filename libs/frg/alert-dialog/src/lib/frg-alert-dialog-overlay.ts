import { Directive, computed, effect, input, untracked } from '@angular/core';
import { OreAlertDialogOverlay } from '@forge-ui/ore/alert-dialog';
import { injectCustomClassSettable } from '@forge-ui/ore/core';
import { frg } from '@forge-ui/frg/utils';
import type { ClassValue } from 'clsx';

@Directive({
	selector: '[frgAlertDialogOverlay],frg-alert-dialog-overlay',
	hostDirectives: [OreAlertDialogOverlay],
})
export class FrgAlertDialogOverlay {
	private readonly _classSettable = injectCustomClassSettable({ optional: true, host: true });

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly _computedClass = computed(() => frg('forge-alert-dialog-overlay', this.userClass()));

	constructor() {
		effect(() => {
			const classValue = this._computedClass();
			untracked(() => this._classSettable?.setClassToCustomElement(classValue));
		});
	}
}
