import {
	AfterViewInit,
	Component,
	computed,
	inject,
	input,
	TemplateRef,
	Type,
	viewChild,
	ViewContainerRef
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { BrnDialogRef } from '../../../brain';
import { HLM_DIALOG_CONTEXT } from '../services/hlm-dialog.service';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

@Component({
	selector: 'hlm-dialog-panel',
	host: {
		'[class]': 'computedClass()',
		'[attr.data-state]': 'state()'
	},
	imports: [
		NgTemplateOutlet
	],
	template: `
		@if (component) {
			@if (isTemplate) {
				<ng-container [ngTemplateOutlet]="$any(component)" />
			} @else {
				<ng-container #outlet />
			}
		} @else {
			<ng-content />
		}
	`
})
export class HlmDialogPanel implements AfterViewInit {
	private readonly _dialogRef = inject(BrnDialogRef);
	private readonly _dialogContext = inject(HLM_DIALOG_CONTEXT, {
		optional: true,
	});

	public readonly state = computed(() => this._dialogRef?.state() ?? 'closed');
	private readonly _vcr = viewChild('outlet', { read: ViewContainerRef });

	public readonly component = this._dialogContext?.$component;
	protected readonly isTemplate = this.component instanceof TemplateRef;

	private readonly _dynamicComponentClass = this._dialogContext?.$dynamicComponentClass;

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm(
		'bg-pulsar-background-color-subtle relative z-50 mx-auto flex flex-col w-full h-full max-h-[98dvh] max-w-[98dvw] overflow-auto rounded-lg border-none outline outline-pulsar-border-color-default focus:outline-pulsar-border-color-default shadow-lg sm:mx-0',
		this.userClass(),
		this._dynamicComponentClass,
	));

	public ngAfterViewInit(): void {
		const vcr = this._vcr();
		if (!vcr || !this.component || this.isTemplate) return;
		const ref = vcr.createComponent(this.component as Type<unknown>);
		const el = ref.location.nativeElement as HTMLElement;
		// classList.add takes one token per argument — hlm() returns a whole class string,
		// and passing that straight in throws InvalidCharacterError on the first space.
		const classes = hlm('contents', this._dynamicComponentClass ?? '').split(/\s+/).filter(Boolean);
		if (classes.length) el.classList.add(...classes);
	}
}
