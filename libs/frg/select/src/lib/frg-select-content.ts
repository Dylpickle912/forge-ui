import { BooleanInput } from '@angular/cdk/coercion';
import { booleanAttribute, ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { OreSelectContent } from '@forge-ui/ore/select';
import { classes, frg } from '@forge-ui/frg/utils';
import { FrgSelectScrollDown } from './frg-select-scroll-down';
import { FrgSelectScrollUp } from './frg-select-scroll-up';

@Component({
	selector: 'frg-select-content',
	imports: [FrgSelectScrollUp, FrgSelectScrollDown],
	changeDetection: ChangeDetectionStrategy.OnPush,
	hostDirectives: [OreSelectContent],
	template: `
		@if (showScroll()) {
			<frg-select-scroll-up />
		}

		<div role="listbox" [class]="_computedListboxClasses()">
			<ng-content />
		</div>

		@if (showScroll()) {
			<frg-select-scroll-down />
		}
	`,
})
export class FrgSelectContent {
	protected readonly _computedListboxClasses = computed(() => frg('flex flex-col'));

	public readonly showScroll = input<boolean, BooleanInput>(false, { transform: booleanAttribute });

	constructor() {
		classes(() => 'forge-select-content relative flex w-(--ore-select-width) overflow-x-hidden overflow-y-auto');
	}
}
