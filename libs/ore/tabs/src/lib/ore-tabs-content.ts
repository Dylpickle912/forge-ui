import { computed, Directive, effect, ElementRef, inject, input, type OnDestroy, untracked } from '@angular/core';
import { OreTabs } from './ore-tabs';

@Directive({
	selector: '[oreTabsContent]',
	exportAs: 'oreTabsContent',
	host: {
		role: 'tabpanel',
		tabindex: '0',
		'[id]': '_contentId()',
		'[attr.aria-labelledby]': '_labelId()',
		'[hidden]': '_isSelected() === false',
	},
})
export class OreTabsContent implements OnDestroy {
	private readonly _root = inject(OreTabs);
	private readonly _elementRef = inject(ElementRef);

	public readonly contentFor = input.required<string>({ alias: 'oreTabsContent' });
	protected readonly _isSelected = computed(() => this._root.$activeTab() === this.contentFor());
	protected readonly _contentId = computed(() => `ore-tabs-content-${this.contentFor()}`);
	protected readonly _labelId = computed(() => `ore-tabs-label-${this.contentFor()}`);

	constructor() {
		effect(() => {
			const contentFor = this.contentFor();
			untracked(() => this._root.registerContent(contentFor, this));
		});
	}

	public focus() {
		this._elementRef.nativeElement.focus();
	}

	ngOnDestroy(): void {
		this._root.unregisterContent(this.contentFor());
	}
}
