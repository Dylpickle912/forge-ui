import { Directive, computed, effect, input, untracked } from '@angular/core';
import { injectCustomClassSettable } from '@forge-ui/ore/core';
import { OreSheetOverlay } from '@forge-ui/ore/sheet';
import { frg } from '@forge-ui/frg/utils';
import type { ClassValue } from 'clsx';

@Directive({
	selector: '[frgSheetOverlay],frg-sheet-overlay',
	hostDirectives: [OreSheetOverlay],
})
export class FrgSheetOverlay {
	private readonly _classSettable = injectCustomClassSettable({ optional: true, host: true });
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly _computedClass = computed(() => frg('forge-sheet-overlay', this.userClass()));

	constructor() {
		effect(() => {
			const classValue = this._computedClass();
			untracked(() => this._classSettable?.setClassToCustomElement(classValue));
		});
	}
}
