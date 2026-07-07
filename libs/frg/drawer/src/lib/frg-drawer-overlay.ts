import { Directive, computed, effect, input, untracked } from '@angular/core';
import { injectCustomClassSettable } from '@forge-ui/ore/core';
import { OreDrawerOverlay } from '@forge-ui/ore/drawer';
import { frg } from '@forge-ui/frg/utils';
import type { ClassValue } from 'clsx';

@Directive({
	selector: '[frgDrawerOverlay],frg-drawer-overlay',
	hostDirectives: [OreDrawerOverlay],
})
export class FrgDrawerOverlay {
	private readonly _classSettable = injectCustomClassSettable({ optional: true, host: true });
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly _computedClass = computed(() =>
		frg(
			'forge-drawer-overlay transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0',
			this.userClass(),
		),
	);

	constructor() {
		effect(() => {
			const classValue = this._computedClass();
			untracked(() => this._classSettable?.setClassToCustomElement(classValue));
		});
	}
}
