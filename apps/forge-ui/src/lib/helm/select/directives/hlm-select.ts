import { cva, type VariantProps } from 'class-variance-authority';
import { computed, Directive, effect, ElementRef, inject, input, Renderer2, signal } from '@angular/core';
import { type ClassValue } from 'clsx';
import { BRN_FORM_FIELD_STATE } from '../../../brain/form-field/brn-form-field-state';
import { BrnSelectPanel } from '../../../brain/select/brn-select-content';
import { BrnSelectOption } from '../../../brain/select/brn-select-option';
import { injectExposesStateProvider } from '../../../helpers/exposes-state';
import { FOCUS_OUTLINE } from '../../../helpers/focus-outline';
import { hlm } from '../../../helpers/hlm';

export const selectTriggerVariants = cva(
	[
		'flex w-full cursor-pointer items-center justify-between gap-2 rounded-pulsar-default border',
		'border-pulsar-border-color-default bg-pulsar-background-color-default text-start text-pulsar-text-color-default',
		'hover:border-pulsar-border-color-strong',
		'data-[disabled]:cursor-not-allowed data-[disabled]:border-pulsar-border-color-subtle data-[disabled]:bg-pulsar-background-color-disabled data-[disabled]:text-pulsar-text-color-disabled',
		FOCUS_OUTLINE,
	].join(' '),
	{
		variants: {
			size: {
				default: 'h-8 px-2.5 text-sm',
				sm: 'h-6 px-2 text-xs',
				lg: 'h-10 px-3 text-base',
			},
			error: {
				true: 'border-pulsar-error-text hover:border-pulsar-error-text focus-visible:outline-pulsar-error',
				false: '',
			},
		},
		defaultVariants: {
			size: 'default',
			error: false,
		},
	},
);

export type SelectTriggerVariants = VariantProps<typeof selectTriggerVariants>;

/** The styled trigger. Sized to match Input, so the two line up in a form. */
@Directive({
	selector: 'button[hlmSelectTrigger]',
	exportAs: 'hlmSelectTrigger',
	host: {
		'[class]': 'computedClass()',
		'[attr.data-disabled]': 'null',
	},
})
export class HlmSelectTrigger {
	private readonly _field = inject(BRN_FORM_FIELD_STATE, { optional: true });

	public readonly size = input<SelectTriggerVariants['size']>('default');
	public readonly error = input<SelectTriggerVariants['error']>(false);

	protected readonly invalid = computed(() => this.error() || (this._field?.invalid() ?? false));

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(selectTriggerVariants({ size: this.size(), error: this.invalid() }), this.userClass()),
	);
}

/** The listbox surface. */
@Directive({
	selector: '[hlmSelectContent]',
	exportAs: 'hlmSelectContent',
	hostDirectives: [BrnSelectPanel],
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmSelectContent {
	private readonly _stateProvider = injectExposesStateProvider({ host: true });
	private readonly _renderer = inject(Renderer2);
	private readonly _element = inject(ElementRef);

	public readonly state = this._stateProvider.state ?? signal('closed');

	constructor() {
		effect(() => this._renderer.setAttribute(this._element.nativeElement, 'data-state', this.state()));
	}

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(
			'flex max-h-[16rem] min-w-[8rem] max-w-screen flex-col gap-0.5 overflow-auto rounded-pulsar-default bg-pulsar-popover-background-color p-1 text-pulsar-popover-foreground-color shadow-md outline outline-pulsar-border-color-default',
			this.userClass(),
		),
	);
}

/** One option. The tick marks the chosen one; hovering focuses, as in Menu. */
@Directive({
	selector: 'button[hlmSelectOption]',
	exportAs: 'hlmSelectOption',
	hostDirectives: [{ directive: BrnSelectOption, inputs: ['brnSelectOption: hlmSelectOption', 'disabled'] }],
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmSelectOption {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(
			[
				'flex w-full cursor-pointer items-center gap-2 rounded-pulsar-default px-2 py-1.5 text-start text-sm',
				'text-pulsar-popover-foreground-color',
				'focus:bg-pulsar-primary-background-transparent focus:text-pulsar-primary-text',
				'data-[state=checked]:font-medium',
				'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
				FOCUS_OUTLINE,
				'focus-visible:outline-offset-[-2px]',
			].join(' '),
			this.userClass(),
		),
	);
}
