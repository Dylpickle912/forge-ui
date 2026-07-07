import { computed, Directive, input } from '@angular/core';
import { stringifyAsLabel } from '@forge-ui/ore/core';
import { injectOreSelectBase } from './ore-select.token';

@Directive({
	selector: '[oreSelectValue]',
	host: {
		'[attr.data-placeholder]': '_isPlaceholder() ? "" : null',
		'[attr.data-hidden]': 'hidden() ? "" : null',
		'[textContent]': '_value()',
	},
})
export class OreSelectValue<T> {
	private readonly _select = injectOreSelectBase<T>();

	public readonly placeholder = input<string>('');

	protected readonly _isPlaceholder = computed(() => !this._select.hasValue());

	public readonly hidden = computed(() => !this._select.hasValue() && !this.placeholder());

	protected readonly _value = computed(() => {
		return this._select.hasValue()
			? stringifyAsLabel(this._select.value(), this._select.itemToString())
			: this.placeholder();
	});
}
