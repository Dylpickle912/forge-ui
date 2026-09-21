import { computed, Directive, ElementRef, inject, input, OnDestroy } from '@angular/core';
import { HlmSidebarService } from '../services';
import { HlmSidebarRegistryService } from '../services/hlm-sidebar-registry.service';
import { hlm } from '../../../helpers/hlm';
import { injectHlmSidebarConfig } from '../hlm-sidebar.token';
import { ClassValue } from 'clsx';

@Directive({
	selector: '[hlmSidebarWrapper],hlm-sidebar-wrapper',
	host: {
		'data-slot': 'sidebar-wrapper',
		'[class]': '_computedClass()',
		'[style.--sidebar-width]': 'sidebarService.sidebarWidth()',
		'[style.--sidebar-width-icon]': 'sidebarWidthIcon',
		'[style.--sidebar-mobile-breakpoint]': 'sidebarMobileBreakpoint',
	},
	providers: [HlmSidebarService],
})
export class HlmSidebarWrapper implements OnDestroy {
	protected readonly sidebarService = inject(HlmSidebarService);
	private readonly registryService = inject(HlmSidebarRegistryService);
	private readonly hostEl = inject<ElementRef<HTMLElement>>(ElementRef);

	private readonly _config = injectHlmSidebarConfig();

	public readonly _storageKey = input<string>(this._config.sidebarStorageKey, {
		alias: 'storageKey'
	});

	protected readonly sidebarWidthIcon = this._config.sidebarWidthIcon;
	protected readonly sidebarMobileBreakpoint = this._config.mobileBreakpoint;

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly _computedClass = computed(() =>
		hlm(
			'group/sidebar-wrapper has-[[data-variant=inset]]:bg-transparent flex h-full w-full overflow-hidden [&:has(>hlm-sidebar[data-side=right])]:flex-row-reverse [&:has(>hlm-sidebar[data-variant=floating][data-collapsible-variant=icon][data-side=left])]:pl-(--sidebar-width-icon) [&:has(>hlm-sidebar[data-variant=floating][data-collapsible-variant-icon][data-side=right])]:pr-(--sidebar-width-icon) relative overflow-x-hidden',
			this.userClass()
		)
	);

	constructor() {
		this.registryService.register(this._storageKey(), this.sidebarService);
		this.sidebarService.registerWidthHost(this.hostEl.nativeElement);
	}

	public ngOnDestroy(): void {
		this.registryService.unregister(this._storageKey());
	}
}
