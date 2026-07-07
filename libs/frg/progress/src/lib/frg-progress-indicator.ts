import { Directionality } from '@angular/cdk/bidi';
import { Directive, computed, inject } from '@angular/core';
import { OreProgressIndicator, injectOreProgress } from '@forge-ui/ore/progress';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgProgressIndicator],frg-progress-indicator',
	hostDirectives: [OreProgressIndicator],
	host: {
		'data-slot': 'progress-indicator',
		'[class.animate-indeterminate]': '_indeterminate()',
		'[style.transform]': '_transform()',
	},
})
export class FrgProgressIndicator {
	private readonly _progress = injectOreProgress();
	private readonly _dir = inject(Directionality);
	// Offset the indicator by the unfilled remainder. In RTL the bar fills from the inline-start
	// (visually the right), so translate the opposite way to keep the fill on the correct side.
	protected readonly _transform = computed(() => {
		const offset = 100 - (this._progress.value() ?? 100);
		return `translateX(${this._dir.valueSignal() === 'rtl' ? '' : '-'}${offset}%)`;
	});
	protected readonly _indeterminate = computed(
		() => this._progress.value() === null || this._progress.value() === undefined,
	);

	constructor() {
		classes(() => 'forge-progress-indicator h-full w-full flex-1 transition-all');
	}
}
