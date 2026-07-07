import { computed, Directive, inject, input, signal } from '@angular/core';
import { provideCustomClassSettableExisting } from '@forge-ui/ore/core';
import { OreDialog } from './ore-dialog';

@Directive({
	selector: '[oreDialogOverlay],ore-dialog-overlay',
	providers: [provideCustomClassSettableExisting(() => OreDialogOverlay)],
})
export class OreDialogOverlay {
	private readonly _oreDialog = inject(OreDialog);
	private readonly _customClass = signal<string | undefined>(undefined);

	public readonly className = input<string | null | undefined>(undefined, { alias: 'class' });
	private readonly _resolvedClass = computed(() => this._customClass() ?? this.className());

	constructor() {
		this._oreDialog.registerOverlayClass(this._resolvedClass);
	}

	public setClassToCustomElement(newClass: string): void {
		this._customClass.set(newClass);
	}
}
