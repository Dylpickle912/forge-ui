import { computed, Directive, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

/**
 * The type scale, as directives over the `.shl-*` classes already defined in styles.css.
 *
 * Directives rather than components, and applied to the element you choose, because the
 * heading level is a property of your document outline rather than of how big the text looks.
 * `hlmH1` on an `<h2>` is legitimate — a section heading that happens to be the largest thing
 * on the page — and a component that rendered its own `<h1>` would make that impossible.
 *
 * The styles live in CSS rather than here so the same scale is available to prose that Angular
 * never touches: markdown rendered at build time, an email template, a static page.
 */

/** Page title. */
@Directive({
	selector: '[hlmH1]',
	exportAs: 'hlmH1',
	host: { '[class]': 'computedClass()' },
})
export class HlmH1 {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('shl-h1', this.userClass()));
}

/** Section heading, with the rule under it. */
@Directive({
	selector: '[hlmH2]',
	exportAs: 'hlmH2',
	host: { '[class]': 'computedClass()' },
})
export class HlmH2 {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('shl-h2', this.userClass()));
}

/** Sub-section heading. */
@Directive({
	selector: '[hlmH3]',
	exportAs: 'hlmH3',
	host: { '[class]': 'computedClass()' },
})
export class HlmH3 {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('shl-h3', this.userClass()));
}

/** The smallest heading in the scale. */
@Directive({
	selector: '[hlmH4]',
	exportAs: 'hlmH4',
	host: { '[class]': 'computedClass()' },
})
export class HlmH4 {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('shl-h4', this.userClass()));
}

/** Body copy, with the spacing that makes a run of paragraphs read. */
@Directive({
	selector: '[hlmP]',
	exportAs: 'hlmP',
	host: { '[class]': 'computedClass()' },
})
export class HlmP {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('shl-p', this.userClass()));
}

/** The larger opening paragraph under a title. */
@Directive({
	selector: '[hlmLead]',
	exportAs: 'hlmLead',
	host: { '[class]': 'computedClass()' },
})
export class HlmLead {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('shl-lead', this.userClass()));
}

/** Emphasised text, larger than body without being a heading. */
@Directive({
	selector: '[hlmLarge]',
	exportAs: 'hlmLarge',
	host: { '[class]': 'computedClass()' },
})
export class HlmLarge {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('shl-large', this.userClass()));
}

/** Fine print. */
@Directive({
	selector: '[hlmSmall]',
	exportAs: 'hlmSmall',
	host: { '[class]': 'computedClass()' },
})
export class HlmSmall {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('shl-small', this.userClass()));
}

/** Secondary text, in the subtle colour. */
@Directive({
	selector: '[hlmMuted]',
	exportAs: 'hlmMuted',
	host: { '[class]': 'computedClass()' },
})
export class HlmMuted {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('shl-muted', this.userClass()));
}

/** A quotation. Apply it to a `<blockquote>`, which is the semantics. */
@Directive({
	selector: '[hlmBlockquote]',
	exportAs: 'hlmBlockquote',
	host: { '[class]': 'computedClass()' },
})
export class HlmBlockquote {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('shl-blockquote', this.userClass()));
}

/** Inline code. Apply it to a `<code>`. */
@Directive({
	selector: '[hlmCode]',
	exportAs: 'hlmCode',
	host: { '[class]': 'computedClass()' },
})
export class HlmCode {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('shl-code', this.userClass()));
}

/** A bulleted list. Apply it to a `<ul>`. */
@Directive({
	selector: '[hlmUl]',
	exportAs: 'hlmUl',
	host: { '[class]': 'computedClass()' },
})
export class HlmUl {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('shl-ul', this.userClass()));
}
