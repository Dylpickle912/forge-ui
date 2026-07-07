import { Directionality } from '@angular/cdk/bidi';
import { Directive, inject, input, model, output, signal } from '@angular/core';
import type { OreTabsContent } from './ore-tabs-content';
import type { OreTabsTrigger } from './ore-tabs-trigger';

export type OreTabsOrientation = 'horizontal' | 'vertical';
export type OreTabsDirection = 'ltr' | 'rtl';
export type OreActivationMode = 'automatic' | 'manual';
export type TabEntry = { trigger: OreTabsTrigger; content: OreTabsContent };

@Directive({
	selector: '[oreTabs]',
	exportAs: 'oreTabs',
	host: {
		'[attr.data-orientation]': 'orientation()',
		'[attr.dir]': 'direction()',
	},
})
export class OreTabs {
	private readonly _dir = inject(Directionality);

	public readonly orientation = input<OreTabsOrientation>('horizontal');
	/** internal **/
	public $orientation = this.orientation;

	/** internal **/
	public readonly direction = this._dir.valueSignal;

	public readonly activeTab = model<string | undefined>(undefined, { alias: 'oreTabs' });
	/** internal **/
	public $activeTab = this.activeTab.asReadonly();

	public readonly activationMode = input<OreActivationMode>('automatic');
	/** internal **/
	public $activationMode = this.activationMode;

	public readonly tabActivated = output<string>();

	private readonly _tabs = signal<{ [key: string]: TabEntry }>({});
	public readonly $tabs = this._tabs.asReadonly();

	public registerTrigger(key: string, trigger: OreTabsTrigger) {
		this.updateEntry(key, { trigger });
	}

	public registerContent(key: string, content: OreTabsContent) {
		this.updateEntry(key, { content });
	}

	public unregisterTrigger(key: string) {
		this.updateEntry(key, { trigger: undefined });
	}

	public unregisterContent(key: string): void {
		this.updateEntry(key, { content: undefined });
	}

	private updateEntry(key: string, patch: Partial<TabEntry>) {
		this._tabs.update((tabs) => {
			const existing = tabs[key] ?? {};
			const merged = { ...existing, ...patch };
			const entryEmpty = !merged.trigger && !merged.content;
			if (entryEmpty) {
				const { [key]: removed, ...rest } = tabs;
				return rest;
			}
			return { ...tabs, [key]: merged };
		});
	}

	emitTabActivated(key: string) {
		this.tabActivated.emit(key);
	}

	setActiveTab(key: string) {
		this.activeTab.set(key);
	}
}
