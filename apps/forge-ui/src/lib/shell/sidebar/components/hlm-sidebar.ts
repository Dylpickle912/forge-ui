import { Component, computed, DOCUMENT, effect, ElementRef, inject, input, output, untracked } from '@angular/core';
import { HlmSidebarService, SidebarVariant } from '../services';
import { hlm } from '../../../helpers/hlm';
import { HlmSheet } from '../../sheet/components/hlm-sheet';
import { HlmSheetContent } from '../../sheet/components/hlm-sheet-content';
import { injectHlmSidebarConfig } from '../hlm-sidebar.token'
import { ClassValue } from 'clsx';
import { BooleanInput, coerceBooleanProperty } from '@angular/cdk/coercion';
import { resolveCssLengthPx } from '../utilities/hlm-sidebar-width.util';
import { CorSheetContent } from '../../../engine';
import { NgTemplateOutlet } from '@angular/common';

@Component({
	selector: 'hlm-sidebar',
	host: {
		'[attr.data-slot]': 'dataSlot()',
		'[class]': 'computedClass()',
		'[attr.data-state]': 'dataState()',
		'[attr.data-collapsible]': 'dataCollapsible()',
		'[attr.data-collapsible-variant]': 'dataCollapsibleVariant()',
		'[attr.data-variant]': 'dataVariant()',
		'[attr.data-side]': 'dataSide()',
		'[attr.data-resizing]': 'sidebarService.resizing() ? "" : null'
	},
	imports: [
		HlmSheet,
		HlmSheetContent,
		CorSheetContent,
		NgTemplateOutlet
	],
	template: `
		<ng-template #contentContainer>
			<ng-content />
		</ng-template>
		@if ((!isMobile() && variant() === 'overlay') || (isMobile() && variantMobile() === 'overlay')) {
			<hlm-sheet
				[side]="side()"
				[hasBackdrop]="overlayHasBackdrop()"
				[state]="sidebarService.open() ? 'open' : 'closed'"
				(stateChanged)="sidebarService.setOpen($event === 'open')">
				<hlm-sheet-content
					*corSheetContent="let ctx"
					data-slot="sidebar"
					data-sidebar="sidebar"
					data-mobile="true"
					class="bg-pulsar-background-color-subtle text-pulsar-text-color-default h-[calc(100%-var(--sidebar-distance-from-top)-var(--sidebar-distance-from-bottom))] top-(--sidebar-distance-from-top) w-(--sidebar-width) []&>button]:hidden p-2"
					[style.--sidebar-width]="sidebarService.sidebarWidth()"
					[style.--sidebar-distance-from-top]="distanceFromTop"
					[style.--sidebar-distance-from-bottom]="distanceFromBottom">
					<div class="flex h-full w-full flex-col">
						<ng-container *ngTemplateOutlet="contentContainer" />
					</div>
				</hlm-sheet-content>
			</hlm-sheet>
		} @else {
			<div data-slot="sidebar-gap" [class]="sidebarGapComputedClass()"></div>
			<div data-slot="sidebar-container" [class]="sidebarContainerComputedClass()">
				<div
					data-sidebar="sidebar"
					data-slot="sidebar-inner"
					class="bg-transparent flex h-full w-full flex-col group-data-[variant=floating]:shadow">
					<ng-container *ngTemplateOutlet="contentContainer" />
				</div>
			</div>
		}
	`
})
export class HlmSidebar {
	protected readonly sidebarService = inject(HlmSidebarService);
	private readonly _config = injectHlmSidebarConfig();
	private readonly _document = inject(DOCUMENT);
	private readonly _hostEl = inject<ElementRef<HTMLElement>>(ElementRef);

	public readonly openChanged = output<boolean>();
	public readonly widthChanged = output<number>();

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	public readonly side = input<'left' | 'right'>('left');
	public readonly variant = input<SidebarVariant>(this.sidebarService.variant());
	public readonly variantMobile = input<SidebarVariant>(this.sidebarService.variantMobile());
	public readonly collapsible = input<'offcanvas' | 'icon' | 'none'>('offcanvas');
	public readonly collapsibleMobile = input<'offcanvas' | 'icon' | 'none'>('offcanvas');
	public readonly overlayHasBackdrop = input<boolean, BooleanInput>(this._config.overlayHasBackdrop, {
		transform: coerceBooleanProperty
	});
	public readonly minWidth = input<string>(this._config.sidebarMinWidth);
	public readonly maxWidth = input<string>(this._config.sidebarMaxWidth);
	public readonly isOpen = input<boolean | undefined>(undefined);

	protected distanceFromTop = this._config.overlayDistanceFromTop;
	protected distanceFromBottom = this._config.overlayDistanceFromBottom;

	protected readonly isMobile = computed(() => this.sidebarService.isMobile());

	private readonly _resizeAllowed = computed(() => !this.isMobile() && this.variant() !== 'overlay' && (this.collapsible() === 'none' || this.sidebarService.state() === 'expanded'));

	protected readonly sidebarGapComputedClass = computed(() => hlm(
		'relative w-[var(--sidebar-width)] bg-transparent transition-[width] h-full duration-200 ease-linear',
		'[[data-resizing]_&]:transition-none!',
		'group-data-[collapsible=offcanvas]:w-0!',
		'group-data-[side=right]:rotate-180!',
		(!this.isMobile() && this.variant() === 'inset') || (this.isMobile() && this.variantMobile() === 'inset')
			? 'group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)_+_theme(spacing.4))]!'
			: 'group-data-[collapsible=icon]:w-[var(--sidebar-width-icon)]!'
	));

	public readonly sidebarContainerClass = input<ClassValue>('');
	protected readonly sidebarContainerComputedClass = computed(() => hlm(
		'absolute inset=y-0 z-10 h-full w-[var(--sidebar-width)] transition-[left,right,width] duration-200 ease-linear border-pulsar-border-color-default',
		'[[data-resizing]_&]:transition-none!',
		'block top-0',
		this.side() === 'left'
			? 'left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]!'
			: 'right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]!',
		(!this.isMobile() && this.variant() === 'inset') || (this.isMobile() && this.variantMobile() === 'inset')
			? 'p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)_+_theme(spacing.4)_+_2px)]!'
			: 'group-data-[collapsible=icon]:w-[var(--sidebar-width-icon)]! group-data-[side=left]:border-r group-data-[side=right]:border-l!',
		this.sidebarContainerClass(),
	));

	protected readonly computedClass = computed(() => {
		let classes: string;
		if ((!this.isMobile() && this.collapsible() === 'none') || (this.isMobile() && this.collapsibleMobile() === 'none')) {
			classes = 'text-pulsar-text-color-default flex h-full flex-col';
		} else if ((!this.isMobile() && this.variant() === 'overlay') || (this.isMobile() && this.variantMobile() === 'overlay')) {
			classes = 'block text-pulsar-text-color-default group peer';
		} else {
			classes = 'text-pulsar-text-color-default group peer block';
		}
		return hlm(
			classes,
			'relative h-full data-[variant=sidebar]:bg-pulsar-background-color-subtle data-[variant=floating]:bg-pulsar-background-color-subtle',
			'data-[variant=floating]:absolute data-[variant=floating]:z-10',
			this.side() === 'left' ? 'data-[variant=floating]:left-0' : 'data-[variant=floating]:right-0',
			this.userClass(),
		)
	});

	protected readonly dataSlot = computed(() => !this.isMobile() ? 'sidebar' : undefined);
	private readonly _collapsible = computed(() => (!this.isMobile() && this.collapsible() !== 'none') || (this.isMobile() && this.collapsibleMobile() !== 'none'));
	protected readonly dataState = computed(() => this.sidebarService.state());
	protected readonly dataCollapsibleVariant = computed(() => (this.isMobile() ? this.collapsibleMobile() : this.collapsible()));
	protected readonly dataCollapsible = computed(() => {
		if (this._collapsible()) return this.sidebarService.state() === 'collapsed' ? (this.isMobile() ? this.collapsibleMobile() : this.collapsible()) : '';
		return undefined;
	});
	protected readonly dataVariant = computed(() => this.isMobile() ? this.variantMobile() : this.variant());
	protected readonly dataSide = computed(() => this.side());

	constructor() {
		effect(() => {
			const variant = this.variant();
			untracked(() => this.sidebarService.setVariant(variant));
		});
		effect(() => {
			const variantMobile = this.variantMobile();
			untracked(() => this.sidebarService.setVariantMobile(variantMobile));
		});
		effect(() => {
			const isOpen = this.isOpen();
			untracked(() => {
				if (isOpen !== undefined) this.sidebarService.open();
			})
		});
		effect(() => {
			const open = this.sidebarService.open();
			untracked(() => this.openChanged.emit(open));
		});
		effect(() => {
			const side = this.side();
			untracked(() => this.sidebarService.setSide(side));
		});
		effect(() => {
			const collapsible = this.isMobile() ? this.collapsibleMobile() : this.collapsible();
			untracked(() => this.sidebarService.setCollapsible(collapsible));
		});
		effect(() => {
			const resizeAllowed = this._resizeAllowed();
			untracked(() => this.sidebarService.setResizeAllowed(resizeAllowed));
		});
		effect(() => {
			const view = this._document.defaultView;
			if (!view) return;
			const el = this._hostEl.nativeElement;
			const minWidth = this.minWidth();
			const maxWidth = this.maxWidth();
			untracked(() => {
				this.sidebarService.setConfigWidthPx(resolveCssLengthPx(this._config.sidebarWidth, el, view) ?? Number.NaN);
				this.sidebarService.setWidthBounds(
					resolveCssLengthPx(minWidth, el, view) ?? Number.NaN,
					resolveCssLengthPx(maxWidth, el, view) ?? Number.NaN,
				)
			});
		});

		effect(() => {
			const px = this.sidebarService.widthPx();
			untracked(() => {
				if (px !== null) this.widthChanged.emit(px);
			})
		});
	}

	public open(): void {
		this.sidebarService.setOpen(true);
	}

	public close(): void {
		this.sidebarService.setOpen(false);
	}

	public toggle(): void {
		this.sidebarService.toggleSidebar();
	}
}
