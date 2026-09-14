import { computed, Directive, ElementRef, inject } from '@angular/core';
import { clamp, hsvToRgb } from './color-utils';
import { injectOreColorPickerBase } from './ore-color-picker.token';

/** Horizontal alpha slider (0–1). Drag or arrow-keys. */
@Directive({
	selector: '[oreColorPickerAlpha]',
	exportAs: 'oreColorPickerAlpha',
	host: {
		tabindex: '0',
		role: 'slider',
		'aria-label': 'Alpha',
		'aria-valuemin': '0',
		'aria-valuemax': '100',
		'[attr.aria-valuenow]': 'Math.round(_picker.alpha() * 100)',
		'[attr.aria-disabled]': '_disabled() ? "true" : null',
		'[attr.data-dragging]': '_dragging ? "" : null',
		'(pointerdown)': 'onPointerDown($event)',
		'(pointermove)': 'onPointerMove($event)',
		'(pointerup)': 'onPointerUp($event)',
		'(keydown)': 'onKeyDown($event)',
	},
})
export class OreColorPickerAlpha {
	protected readonly Math = Math;
	private readonly _el = inject<ElementRef<HTMLElement>>(ElementRef);
	protected readonly _picker = injectOreColorPickerBase();

	protected readonly _disabled = this._picker.disabledState;
	protected _dragging = false;

	public readonly thumbLeft = computed(() => `${this._picker.alpha() * 100}%`);

	/** A left→right transparent→opaque gradient of the current colour, for the track background. */
	public readonly trackGradient = computed(() => {
		const { r, g, b } = hsvToRgb(this._picker.hue(), this._picker.saturation(), this._picker.brightness());
		return `linear-gradient(to right, rgba(${r}, ${g}, ${b}, 0), rgb(${r}, ${g}, ${b}))`;
	});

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
		let a = this._picker.alpha();
		if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') a -= step;
		else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') a += step;
		else return;
		event.preventDefault();
		this._picker.setAlpha(clamp(a, 0, 1));
	}

	private _update(event: PointerEvent): void {
		const rect = this._el.nativeElement.getBoundingClientRect();
		if (!rect.width) return;
		this._picker.setAlpha(clamp((event.clientX - rect.left) / rect.width, 0, 1));
	}
}
