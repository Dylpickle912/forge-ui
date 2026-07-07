import type { BooleanInput } from '@angular/cdk/coercion';
import type { ComponentType } from '@angular/cdk/portal';
import { NgComponentOutlet } from '@angular/common';
import { booleanAttribute, ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideX } from '@ng-icons/lucide';
import { OreDialogRef, injectOreDialogContext } from '@forge-ui/ore/dialog';
import { FrgButton } from '@forge-ui/frg/button';

import { classes } from '@forge-ui/frg/utils';
import { FrgDialogClose } from './frg-dialog-close';

type FrgDialogContentContext = {
	$component?: ComponentType<unknown>;
	$dynamicComponentClass?: string;
	$showCloseButton?: boolean;
};

@Component({
	selector: 'frg-dialog-content',
	imports: [NgComponentOutlet, FrgButton, FrgDialogClose, NgIcon],
	providers: [provideIcons({ lucideX })],
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: {
		'data-slot': 'dialog-content',
		'[attr.data-state]': 'state()',
	},
	template: `
		@if (component) {
			<ng-container [ngComponentOutlet]="component" />
		} @else {
			<ng-content />
		}

		@if (showCloseButton()) {
			<button frgBtn variant="ghost" size="icon-sm" class="forge-dialog-close" frgDialogClose>
				<span class="sr-only">close</span>
				<ng-icon name="lucideX" />
			</button>
		}
	`,
})
export class FrgDialogContent {
	private readonly _dialogRef = inject(OreDialogRef);
	private readonly _dialogContext = injectOreDialogContext<FrgDialogContentContext | null>({ optional: true });

	public readonly showCloseButton = input<boolean, BooleanInput>(this._dialogContext?.$showCloseButton ?? true, {
		transform: booleanAttribute,
	});

	public readonly state = computed(() => this._dialogRef?.state() ?? 'closed');

	public readonly component = this._dialogContext?.$component;
	private readonly _dynamicComponentClass = this._dialogContext?.$dynamicComponentClass;

	constructor() {
		classes(() => ['forge-dialog-content relative mx-auto w-full outline-none sm:mx-0', this._dynamicComponentClass]);
	}
}
