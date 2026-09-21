import { cva, type VariantProps } from 'class-variance-authority';
import {
	computed,
	Directive,
	effect,
	ElementRef,
	inject,
	input,
	numberAttribute,
	booleanAttribute,
} from '@angular/core';
import { BooleanInput, NumberInput } from '@angular/cdk/coercion';
import { type ClassValue } from 'clsx';
import { BRN_FORM_FIELD_STATE } from '../../../brain/form-field/brn-form-field-state';
import { FOCUS_OUTLINE } from '../../../helpers/focus-outline';
import { hlm } from '../../../helpers/hlm';

export const textareaVariants = cva(
	[
		'flex w-full min-w-0 rounded-pulsar-default border border-pulsar-border-color-default bg-pulsar-background-color-default text-pulsar-text-color-default',
		'placeholder:text-pulsar-text-color-subtle',
		'hover:border-pulsar-border-color-strong',
		'disabled:cursor-not-allowed disabled:border-pulsar-border-color-subtle disabled:bg-pulsar-background-color-disabled disabled:text-pulsar-text-color-disabled disabled:hover:border-pulsar-border-color-subtle',
		'read-only:bg-pulsar-background-color-subtle',
		FOCUS_OUTLINE,
	].join(' '),
	{
		variants: {
			size: {
				default: 'px-2.5 py-1.5 text-sm',
				sm: 'px-2 py-1 text-xs',
				lg: 'px-3 py-2 text-base',
			},
			resize: {
				vertical: 'resize-y',
				none: 'resize-none',
			},
			error: {
				true: 'border-pulsar-error-text hover:border-pulsar-error-text focus-visible:outline-pulsar-error',
				false: '',
			},
		},
		defaultVariants: {
			size: 'default',
			resize: 'vertical',
			error: false,
		},
	},
);

export type TextareaVariants = VariantProps<typeof textareaVariants>;

/**
 * Styled multi-line text entry, applied to a native `<textarea>`.
 *
 * With `autoResize` the control grows with its content instead of scrolling, up to `maxRows`.
 * That switches resizing off, because a height the user dragged and a height the content
 * dictates cannot both win.
 */
@Directive({
	selector: 'textarea[hlmTextarea]',
	exportAs: 'hlmTextarea',
	host: {
		'[class]': 'computedClass()',
		'[attr.aria-invalid]': 'invalid() || null',
		'[attr.aria-describedby]': 'describedBy()',
		'(input)': 'autoResize() && fit()',
	},
})
export class HlmTextarea {
	private readonly _el = inject<ElementRef<HTMLTextAreaElement>>(ElementRef);
	private readonly _field = inject(BRN_FORM_FIELD_STATE, { optional: true });

	public readonly size = input<TextareaVariants['size']>('default');
	public readonly error = input<TextareaVariants['error']>(false);
	public readonly resize = input<TextareaVariants['resize']>('vertical');

	/** Grow to fit the content instead of scrolling. */
	public readonly autoResize = input<boolean, BooleanInput>(false, { transform: booleanAttribute });
	/** Ceiling for autoResize; past it the textarea scrolls again. */
	public readonly maxRows = input<number, NumberInput>(0, { transform: numberAttribute });

	protected readonly invalid = computed(() => this.error() || (this._field?.invalid() ?? false));
	protected readonly describedBy = computed(() => this._field?.describedBy() ?? null);

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(
			textareaVariants({
				size: this.size(),
				error: this.invalid(),
				resize: this.autoResize() ? 'none' : this.resize(),
			}),
			this.userClass(),
		),
	);

	constructor() {
		// Re-fit when the value is set from outside, not just typed into.
		effect(() => {
			if (this.autoResize()) this.fit();
		});
	}

	/** Collapse first so the scroll height reports the content, not the current box. */
	protected fit(): void {
		const el = this._el.nativeElement;
		el.style.height = 'auto';

		const max = this.maxRows();
		if (max > 0) {
			const line = Number.parseFloat(getComputedStyle(el).lineHeight) || 20;
			const padding = el.offsetHeight - el.clientHeight + Number.parseFloat(getComputedStyle(el).paddingTop) * 2;
			const ceiling = line * max + padding;
			el.style.height = `${Math.min(el.scrollHeight, ceiling)}px`;
			el.style.overflowY = el.scrollHeight > ceiling ? 'auto' : 'hidden';
			return;
		}

		el.style.height = `${el.scrollHeight}px`;
		el.style.overflowY = 'hidden';
	}
}
