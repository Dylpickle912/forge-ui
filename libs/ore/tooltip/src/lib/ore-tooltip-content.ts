import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { ClassValue } from 'clsx';
import { OreTooltipPosition } from './ore-tooltip-position';
import { OreTooltipStringTemplateOutlet } from './ore-tooltip-string-template-outlet';
import { OreTooltipType } from './ore-tooltip-type';

let uniqueId = 0;

@Component({
	imports: [OreTooltipStringTemplateOutlet],
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: {
		'[class]': '_tooltipClass()',
		'[attr.id]': 'id()',
		'[attr.data-side]': '_position()',
		'[attr.data-state]': 'state()',
		role: 'tooltip',
	},
	template: `
		<ng-container *oreTooltipStringTemplateOutlet="_tooltipText()">{{ _tooltipText() }}</ng-container>

		<span [class]="_arrowClass()">
			<svg [class]="_svgClass()" width="10" height="5" viewBox="0 0 30 10" preserveAspectRatio="none">
				<polygon points="0,0 30,0 15,10" />
			</svg>
		</span>
	`,
})
export class OreTooltipContent {
	public readonly id = input<string>(`ore-tooltip-${++uniqueId}`);
	public readonly state = signal<'closed' | 'open' | 'instant-open'>('closed');

	protected readonly _tooltipClass = signal<ClassValue>('');
	protected readonly _arrowClass = signal<ClassValue>('');
	protected readonly _svgClass = signal<ClassValue>('');

	protected readonly _position = signal<OreTooltipPosition>('top');
	protected readonly _tooltipText = signal<OreTooltipType>(null);

	public setProps(
		tooltipText: OreTooltipType,
		position: OreTooltipPosition,
		tooltipClasses: ClassValue,
		arrowClasses: ClassValue,
		svgClasses: ClassValue,
	): void {
		if (tooltipText) {
			this._tooltipText.set(tooltipText);
		}
		this._position.set(position);

		this._tooltipClass.set(tooltipClasses);
		this._arrowClass.set(arrowClasses);
		this._svgClass.set(svgClasses);
	}
}
