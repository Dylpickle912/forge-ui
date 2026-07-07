import { ChangeDetectionStrategy, Component, model } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { OreSlider, OreSliderRange, OreSliderThumb, OreSliderTrack } from '../../index';

@Component({
	imports: [FormsModule, OreSlider, OreSliderThumb, OreSliderTrack, OreSliderRange],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<div>
			<pre data-testid="value-indicator-pre">Temperature: {{ temperature()[0] }}</pre>
		</div>
		<form ngForm>
			<div oreSlider aria-label="fallback-label" [min]="0" [(ngModel)]="temperature" name="temperature">
				<div oreSliderTrack>
					<div oreSliderRange></div>
				</div>

				<span oreSliderThumb></span>
			</div>
		</form>
		<button data-testid="change-value-btn" (click)="changeValue(24)">Change temperature value</button>
	`,
})
export class TemplateDrivenFormSlider {
	public readonly temperature = model<number[]>([0]);

	changeValue(value: number) {
		this.temperature.set([value]);
	}
}

@Component({
	imports: [ReactiveFormsModule, OreSlider, OreSliderThumb, OreSliderTrack, OreSliderRange],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<div>
			<pre data-testid="value-indicator-pre">
				Temperature: {{ _temperatureGroup.controls.temperature.getRawValue()?.[0] }}
			</pre
			>
		</div>
		<form [formGroup]="_temperatureGroup">
			<div oreSlider aria-label="fallback-label" [min]="0" formControlName="temperature">
				<div oreSliderTrack>
					<div oreSliderRange></div>
				</div>

				<span oreSliderThumb></span>
			</div>
		</form>
		<button data-testid="change-value-btn" (click)="changeValue(24)">Change temperature value</button>
	`,
})
export class ReactiveFormSlider {
	public readonly temperature = model<number[]>([46]);

	protected readonly _temperatureGroup = new FormGroup({
		temperature: new FormControl<number[]>(this.temperature()),
	});

	changeValue(value: number) {
		this._temperatureGroup.controls.temperature.patchValue([value]);
	}
}
