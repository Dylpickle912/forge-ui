import { computed, Directive } from '@angular/core';
import { injectOreCommand } from './ore-command.token';

@Directive({
	selector: '[oreCommandSeparator]',
	host: {
		role: 'separator',
		'[attr.data-hidden]': '_hasSearchInput() ? true : null',
	},
})
export class OreCommandSeparator {
	private readonly _command = injectOreCommand();

	/** Determine if the command has any search input */
	protected readonly _hasSearchInput = computed(() => this._command.search().length > 0);
}
