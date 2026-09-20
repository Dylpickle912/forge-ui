import { cva, type VariantProps } from 'class-variance-authority';
import { computed, Directive, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

export const alertVariants = cva(
	'flex w-full items-start gap-3 rounded-pulsar-default border px-4 py-3 text-sm',
	{
		variants: {
			color: {
				default: 'border-pulsar-border-color-subtle bg-pulsar-background-color-subtle text-pulsar-text-color-default',
				info: 'border-transparent bg-pulsar-info-background-transparent text-pulsar-info-text',
				success: 'border-transparent bg-pulsar-success-background-transparent text-pulsar-success-text',
				warning: 'border-transparent bg-pulsar-warning-background-transparent text-pulsar-warning-text',
				error: 'border-transparent bg-pulsar-error-background-transparent text-pulsar-error-text',
			},
		},
		defaultVariants: {
			color: 'default',
		},
	},
);

export type AlertVariants = VariantProps<typeof alertVariants>;

/**
 * An inline message box.
 *
 * `role` is an input rather than a fixed value, because the right one depends on when the
 * message appears — and getting it wrong is worse than leaving it off.
 *
 * A message that is on the page when it loads is just content, and needs no role at all. One
 * that appears in response to something the user did should be announced: `status` waits for a
 * pause, `alert` interrupts. Reserve `alert` for things that genuinely cannot wait, because it
 * cuts across whatever the screen reader was saying.
 *
 * Note this is an *inline* alert. The modal kind that demands an answer is Alert Dialog.
 */
@Directive({
	selector: '[hlmAlert]',
	exportAs: 'hlmAlert',
	host: {
		'[attr.role]': 'role() === "none" ? null : role()',
		'[class]': 'computedClass()',
	},
})
export class HlmAlert {
	public readonly color = input<AlertVariants['color']>('default');
	/** `none` for a message already on the page; `status` to announce politely; `alert` to interrupt. */
	public readonly role = input<'none' | 'status' | 'alert'>('none');

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm(alertVariants({ color: this.color() }), this.userClass()));
}

/** The message's heading. */
@Directive({
	selector: '[hlmAlertTitle]',
	exportAs: 'hlmAlertTitle',
	host: { '[class]': 'computedClass()' },
})
export class HlmAlertTitle {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm('m-0 font-medium tracking-tight', this.userClass()),
	);
}

/**
 * The body.
 *
 * Its colour is inherited from the alert rather than set here, so the whole message reads as
 * one voice instead of a coloured heading over grey text.
 */
@Directive({
	selector: '[hlmAlertDescription]',
	exportAs: 'hlmAlertDescription',
	host: { '[class]': 'computedClass()' },
})
export class HlmAlertDescription {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('m-0 opacity-90', this.userClass()));
}

/**
 * The leading icon.
 *
 * `aria-hidden`, because the icon restates the colour and the colour restates the words. The
 * words are the message.
 */
@Directive({
	selector: '[hlmAlertIcon]',
	exportAs: 'hlmAlertIcon',
	host: {
		'aria-hidden': 'true',
		'[class]': 'computedClass()',
	},
})
export class HlmAlertIcon {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm('mt-0.5 inline-flex size-4 shrink-0 items-center justify-center', this.userClass()),
	);
}
