import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { OreSwitch } from './ore-switch';

@Component({
	selector: 'ore-switch-thumb',
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: {
		role: 'presentation',
		'[attr.data-state]': "_switch.checked() ? 'checked' : 'unchecked'",
		'(click)': '$event.preventDefault()',
	},
	template: '',
})
export class OreSwitchThumb {
	protected readonly _switch = inject(OreSwitch);
}
