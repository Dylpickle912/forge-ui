import { computed, Directive, ElementRef, inject } from '@angular/core';
import { clamp } from './color-utils';
import { injectOreColorPickerBase } from './ore-color-picker.token';

/**
 * The 2-D saturation/brightness surface. Drag (pointer) or arrow-keys to set saturation (x) and
 * brightness (y). Expose `thumbLeft`/`thumbTop` for positioning a thumb.
 */
@Directive({
	selector: '[oreColorPickerArea]',
	exportAs: 'oreColorPickerArea',
	host: {
		tabindex: '0',
		role: 'slider',
		'aria-label': 'Saturation and brightness',
		'[attr.aria-disabled]': '_disabled() ? "true" : null',
		'[attr.data-dragging]': '_dragging ? "" : null',
		'(pointerdown)': 'onPointerDown($event)',
		'(pointermove)': 'onPointerMove($event)',
		'(pointerup)': 'onPointerUp($event)',
		'(keydown)': 'onKeyDown($event)',
	},
})
export class OreColorPickerArea {
	private readonly _el = inject<ElementRef<HTMLElement>>(ElementRef);
	private readonly _picker = injectOreColorPickerBase();

	protected readonly _disabled = this._picker.disabledState;
	protected _dragging = false;

	public readonly thumbLeft = computed(() => `${this._picker.saturation() * 100}%`);
	public readonly thumbTop = computed(() => `${(1 - this._picker.brightness()) * 100}%`);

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
		const step = event.shiftKey ? 0.1 : 0.02;
		let s = this._picker.saturation();
		let v = this._picker.brightness();

		switch (event.key) {
			case 'ArrowLeft':
				s -= step;
				break;
			case 'ArrowRight':
				s += step;
				break;
			case 'ArrowUp':
				v += step;
				break;
			case 'ArrowDown':
				v -= step;
				break;
			default:
				return;
		}
		event.preventDefault();
		this._picker.setSaturationBrightness(clamp(s, 0, 1), clamp(v, 0, 1));
	}

	private _update(event: PointerEvent): void {
		const rect = this._el.nativeElement.getBoundingClientRect();
		if (!rect.width || !rect.height) return;
		const s = clamp((event.clientX - rect.left) / rect.width, 0, 1);
		const v = 1 - clamp((event.clientY - rect.top) / rect.height, 0, 1);
		this._picker.setSaturationBrightness(s, v);
	}
}
