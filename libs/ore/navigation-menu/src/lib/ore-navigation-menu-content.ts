import { computed, Directive, effect, inject, Renderer2, TemplateRef, untracked } from '@angular/core';
import { Subject } from 'rxjs';
import { OreNavigationMenuContentService } from './ore-navigation-menu-content.service';
import { injectOreNavigationMenuItem } from './ore-navigation-menu-item.token';
import { injectOreNavigationMenu } from './ore-navigation-menu.token';
import { OreParentNavMenu, provideOreParentNavMenu } from './ore-parent-nav-menu.token';

@Directive({
	selector: '[oreNavigationMenuContent]',
	providers: [provideOreParentNavMenu(() => ({ subNavVisible$: new Subject<boolean>() }))],
})
export class OreNavigationMenuContent {
	private readonly _navigationMenu = injectOreNavigationMenu();
	private readonly _navigationMenuItem = injectOreNavigationMenuItem();
	private readonly _contentService = inject(OreNavigationMenuContentService);
	private readonly _tpl = inject(TemplateRef);
	private readonly _renderer = inject(Renderer2);
	private readonly _subNavContext = inject(OreParentNavMenu);

	private readonly _navMenuValue = this._navigationMenu.value;
	private readonly _prevNavMenuValue = this._navigationMenu.previousValue;

	private readonly _id = this._navigationMenuItem.id;
	private readonly _isActive = this._navigationMenuItem.isActive;
	private readonly _wasActive = this._navigationMenuItem.wasActive;
	private readonly _state = this._navigationMenuItem.state;

	private readonly _contentEl = this._contentService.contentEl;

	private readonly _menuItemsIds = this._navigationMenu.menuItemIds;
	private readonly _orientation = computed(() => this._navigationMenu.context().orientation);
	private readonly _dir = computed(() => this._navigationMenu.context().dir);

	constructor() {
		if (!this._tpl) return;
		this._navigationMenuItem.contentTemplate.set(this._tpl);
		this._navigationMenuItem.subNavVisible$.next(this._subNavContext.subNavVisible$);

		effect(() => {
			const el = this._contentEl();
			if (el) {
				this._renderer.setAttribute(el, 'tabindex', '0');
				this._renderer.setAttribute(el, 'data-slot', 'navigation-menu-content');
			}
		});

		effect(() => {
			const el = this._contentEl();
			if (el) {
				this._renderer.setAttribute(el, 'data-state', this._state());
			}
		});

		effect(() => {
			const el = this._contentEl();
			if (el) {
				this._renderer.setAttribute(el, 'data-orientation', this._orientation());
			}
		});

		effect(() => {
			const isActive = this._isActive();
			const wasActive = this._wasActive();
			const dir = this._dir();
			const orientation = this._orientation();

			const el = untracked(this._contentEl);
			if (!el) return;

			const id = this._id();
			const menuItemsIds =
				dir === 'rtl' && orientation === 'horizontal' ? this._menuItemsIds().slice().reverse() : this._menuItemsIds();

			if (isActive) {
				const prevNavMenuValue = this._prevNavMenuValue();
				const isPrevLink = untracked(() => this._navigationMenu.isLink(prevNavMenuValue));

				if (prevNavMenuValue && !isPrevLink) {
					const motion = menuItemsIds.indexOf(id) > menuItemsIds.indexOf(prevNavMenuValue) ? 'from-end' : 'from-start';
					this._renderer.setAttribute(el, 'data-motion', motion);
				}
			} else if (wasActive) {
				const navMenuValue = this._navMenuValue();
				const isLink = untracked(() => this._navigationMenu.isLink(navMenuValue));
				if (!navMenuValue || isLink) return;

				const motion = menuItemsIds.indexOf(id) > menuItemsIds.indexOf(navMenuValue) ? 'to-end' : 'to-start';
				this._renderer.setAttribute(el, 'data-motion', motion);
			}
		});
	}
}
