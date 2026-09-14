import { computed, Directive, ElementRef, inject } from '@angular/core';
import { clamp } from './color-utils';
import { injectOreColorPickerBase } from './ore-color-picker.token';

/** Horizontal hue slider (0–360). Drag or arrow-keys. Expose `thumbLeft` for the thumb. */
@Directive({
	selector: '[oreColorPickerHue]',
	exportAs: 'oreColorPickerHue',
	host: {
		tabindex: '0',
		role: 'slider',
		'aria-label': 'Hue',
		'aria-valuemin': '0',
		'aria-valuemax': '360',
		'[attr.aria-valuenow]': 'Math.round(_picker.hue())',
		'[attr.aria-disabled]': '_disabled() ? "true" : null',
		'[attr.data-dragging]': '_dragging ? "" : null',
		'(pointerdown)': 'onPointerDown($event)',
		'(pointermove)': 'onPointerMove($event)',
		'(pointerup)': 'onPointerUp($event)',
		'(keydown)': 'onKeyDown($event)',
	},
})
export class OreColorPickerHue {
	protected readonly Math = Math;
	private readonly _el = inject<ElementRef<HTMLElement>>(ElementRef);
	protected readonly _picker = injectOreColorPickerBase();

	protected readonly _disabled = this._picker.disabledState;
	protected _dragging = false;

	public readonly thumbLeft = computed(() => `${(this._picker.hue() / 360) * 100}%`);

	protected onPointerDown(event: PointerEvent): void {
		if (this._disabled()) return;
		this._dragging = true;
		this._el.nativeElement.setPointerCapture?.(event.pointerId);
		this._update(event);
		event.preventDefault();
	}

	protected onPointerMove(event: PointerEvent): void {
		if (!this._dragging) return;
		this._update(event);
	}

	protected onPointerUp(event: PointerEvent): void {
		this._dragging = false;
		this._el.nativeElement.releasePointerCapture?.(event.pointerId);
	}

	protected onKeyDown(event: KeyboardEvent): void {
		if (this._disabled()) return;
		const step = event.shiftKey ? 10 : 2;
		let h = this._picker.hue();
		if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') h -= step;
		else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') h += step;
		else return;
		event.preventDefault();
		this._picker.setHue(clamp(h, 0, 360));
	}

	private _update(event: PointerEvent): void {
		const rect = this._el.nativeElement.getBoundingClientRect();
		if (!rect.width) return;
		const ratio = clamp((event.clientX - rect.left) / rect.width, 0, 1);
		this._picker.setHue(ratio * 360);
	}
}
