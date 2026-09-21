import { Component, computed, Directive, inject, input } from '@angular/core';
import { FontIconResult, IconRegistryService, SvgLiteralIconResult } from '../services/icon-registry.service';
import { injectHlmIconConfig } from '../hlm-icon.token';

export type IconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'none' | (Record<never, never> & string);

@Directive({
	selector: 'span[hlmIcon]',
	host: {
		class: 'inline-block select-none text-[1em] [&>svg]:w-[1em] [&>svg]:h-[1em] absolute left-0 top-0 right-0 bottom-0',
	}
})
export class HlmIconDirective {
	public readonly size = input<IconSize>();
}

@Component({
	selector: 'hlm-icon',
	host: {
		'[style.--hlm-icon__size]': 'computedSize()',
		class: 'inline-block relative w-[1em] h-[1em]',
		'[style.font-size]': 'computedSize()',
		role: 'img',
		'aria-hidden': 'true'
	},
	imports: [
		HlmIconDirective
	],
	template: `
		@let svgIcon = svgLiteral();
		@let cIcon = classIcon();

		@if (svgIcon) {
			<span hlmIcon [size]="computedSize()" [innerHTML]="svgIcon.svgContent"></span>
		} @else if (cIcon) {
			<span hlmIcon [size]="computedSize()" [class]="cIcon.className">{{ cIcon.iconName }}</span>
		}
	`
})
export class HlmIcon {
	private readonly iconRegistryService = inject(IconRegistryService);

	private readonly _config = injectHlmIconConfig();

	public readonly size = input<IconSize>(this._config.size);
	public readonly name = input.required<string>();
	public readonly iconSet = input<string | undefined>(undefined);

	protected readonly computedSize = computed(() => {
		const size = this.size();

		switch (size) {
			case 'xs':
				return '10px';
			case 'sm':
				return '12px';
			case 'md':
				return '16px';
			case 'lg':
				return '24px';
			case 'xl':
				return '32px';
			default:
				return size;
		}
	});

	protected readonly icon = computed(() => this.iconRegistryService.getIcon(this.name(), this.iconSet()));
	protected svgLiteral = computed(() => {
		const icon = this.icon();
		if (!icon || icon.type !== 'Literal') return undefined;
		return icon as SvgLiteralIconResult;
	});

	protected classIcon = computed(() => {
		const icon = this.icon();
		if (!icon || icon.type !== 'Font') return undefined;
		return icon as FontIconResult;
	})
}
