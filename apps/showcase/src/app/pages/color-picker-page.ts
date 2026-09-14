import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FrgColorPickerImports } from '@forge-ui/frg/color-picker';
import { type ApiRow, DOCS_IMPORTS } from '../shared/docs';

@Component({
	selector: 'app-color-picker-page',
	imports: [DOCS_IMPORTS, FrgColorPickerImports],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<docs-page title="Color Picker" lead="Full-HSV picker: saturation/brightness area, hue & alpha sliders, hex input.">
			<docs-section heading="Example">
				<docs-example caption="value is a hex string; alpha adds 8-digit hex" [code]="code">
					<frg-color-picker [(value)]="color">
						<frg-color-picker-trigger />
						<ng-template frgColorPickerPortal>
							<frg-color-picker-panel />
						</ng-template>
					</frg-color-picker>
					<span class="font-mono text-sm">{{ color() }}</span>
					<span class="inline-block size-8 rounded-md border" [style.background]="color()"></span>
				</docs-example>
			</docs-section>

			<docs-section heading="Without alpha">
				<docs-example caption="[showAlpha]=false on the panel">
					<frg-color-picker [(value)]="solid">
						<frg-color-picker-trigger />
						<ng-template frgColorPickerPortal>
							<frg-color-picker-panel [showAlpha]="false" />
						</ng-template>
					</frg-color-picker>
					<span class="font-mono text-sm">{{ solid() }}</span>
				</docs-example>
			</docs-section>

			<docs-section heading="API">
				<docs-api-table [rows]="api" />
			</docs-section>
		</docs-page>
	`,
})
export class ColorPickerPage {
	protected readonly color = signal('#3b82f6');
	protected readonly solid = signal('#22c55e');

	protected readonly code = `<frg-color-picker [(value)]="color">
  <frg-color-picker-trigger />
  <ng-template frgColorPickerPortal>
    <frg-color-picker-panel />
  </ng-template>
</frg-color-picker>`;

	protected readonly api: ApiRow[] = [
		{ name: 'value', type: 'model<string | null>', description: 'Hex color (#rrggbb, or #rrggbbaa when alpha < 1).' },
		{ name: 'disabled', type: 'boolean', default: 'false', description: 'Disables the picker.' },
		{ name: 'panel.showAlpha', type: 'boolean', default: 'true', description: 'Show the alpha slider.' },
	];
}
