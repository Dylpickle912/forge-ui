import { computed, contentChild, Directive, ElementRef, inject, input, signal, TemplateRef } from '@angular/core';
import { OreButton } from '@forge-ui/ore/button';
import { Observable, Subject } from 'rxjs';
import { OreNavigationMenuContentService } from './ore-navigation-menu-content.service';
import { OreNavigationMenuFocusable } from './ore-navigation-menu-item-focusable.token';
import { provideOreNavigationMenuItem } from './ore-navigation-menu-item.token';
import { injectOreNavigationMenu } from './ore-navigation-menu.token';

@Directive({
	selector: 'li[oreNavigationMenuItem]',
	providers: [provideOreNavigationMenuItem(OreNavigationMenuItem), OreNavigationMenuContentService],
	host: {
		'[id]': 'id()',
		'[attr.data-disabled]': 'disabled() || null',
		'[attr.data-active]': 'isActive() ? "true" : null',
		'data-slot': 'navigation-menu-item',
	},
})
export class OreNavigationMenuItem {
	private static _id = 0;

	private readonly _navigationMenu = injectOreNavigationMenu();
	private readonly _contentService = inject(OreNavigationMenuContentService);

	public readonly el = inject<ElementRef<HTMLElement>>(ElementRef);

	public readonly navMenuElRef = this._navigationMenu.el;

	/** The id of the navigation menu item */
	public readonly id = input<string>(`ore-navigation-menu-item-${++OreNavigationMenuItem._id}`);

	public readonly isActive = computed(() => this.id() === this._navigationMenu.value());

	public readonly wasActive = computed(() => this.id() === this._navigationMenu.previousValue());

	public readonly state = computed(() => (this.isActive() ? 'open' : 'closed'));

	public readonly contentTemplate = signal<TemplateRef<unknown> | null>(null);

	public readonly contentHovered$ = this._contentService.hovered$;

	public readonly subNavVisible$ = new Subject<Observable<boolean>>();

	public readonly focusable = contentChild.required(OreNavigationMenuFocusable);

	private readonly _triggerOrLinkBtn = contentChild.required(OreNavigationMenuFocusable, { read: OreButton });

	public readonly disabled = computed(() => this._triggerOrLinkBtn().disabled());
}
