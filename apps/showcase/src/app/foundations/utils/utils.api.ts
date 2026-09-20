import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Utils: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const UTILS_DOC: ComponentDoc = {
	id: 'utils',
	title: 'Utils',
	status: 'new',
	category: 'Foundations',
	ticket: '86bc0kpf7',
	layers: { shell: true, core: false },
	lead: 'The helpers every element in the library is built on, and the ones worth reaching for when you build your own. Chiefly hlm(), which is why passing a class to any component in this library works the way you expect.',
	importLine: "import { hlm, FOCUS_OUTLINE } from '@forge-ui';",
	code: `import { computed, Directive, input } from '@angular/core';
import { cva } from 'class-variance-authority';
import type { ClassValue } from 'clsx';
import { FOCUS_OUTLINE, hlm } from '@forge-ui';

const chipVariants = cva(
  ['inline-flex items-center rounded-pulsar-default px-2 py-1 text-xs', FOCUS_OUTLINE].join(' '),
  { variants: { tone: { neutral: 'bg-pulsar-background-color-subtle', primary: 'bg-pulsar-primary-background-transparent' } } },
);

@Directive({
  selector: '[appChip]',
  host: { '[class]': 'computedClass()' },
})
export class AppChip {
  public readonly tone = input<'neutral' | 'primary'>('neutral');

  // hlm() puts the caller's class last, so px-4 beats the px-2 above
  // instead of both landing in the class list and the cascade deciding.
  public readonly userClass = input<ClassValue>('', { alias: 'class' });
  protected readonly computedClass = computed(() =>
    hlm(chipVariants({ tone: this.tone() }), this.userClass()),
  );
}`,
	props: [
		{
			name: 'hlm(...classes)',
			type: '(...inputs: ClassValue[]) => string',
			def: '—',
			desc: 'clsx for conditionals, then tailwind-merge to resolve conflicts by precedence. Later arguments win, which is what makes passing class to a component reliable rather than a cascade race.',
		},
		{
			name: 'FOCUS_OUTLINE',
			type: 'string',
			def: '—',
			desc: 'The shared focus indicator. Spells out focus-visible:outline-solid, because a control that also sets outline-none leaves outline-style: none and renders no focus ring at all.',
		},
		{
			name: 'FOCUS_OUTLINE_ERROR',
			type: 'string',
			def: '—',
			desc: 'The same indicator tinted for a control in an error state.',
		},
		{
			name: 'createInjectionToken(description)',
			type: '(description) => [inject, provide, provideExisting, token]',
			def: '—',
			desc: 'A token plus its inject and provide functions in one call, so configuration tokens are declared once rather than assembled by hand each time.',
		},
		{
			name: 'numberOrUndefinedAttribute(value)',
			type: '(value: unknown) => number | undefined',
			def: '—',
			desc: 'numberAttribute that keeps undefined as undefined instead of turning an absent input into NaN — for inputs where "not set" and zero mean different things.',
		},
		{
			name: 'computedPrevious(signal)',
			type: '<T>(source: Signal<T>) => Signal<T>',
			def: '—',
			desc: 'The value a signal had before its latest change, for transitions that need to know where they came from.',
		},
	],
	dos: [
		'Put the caller’s class last in hlm(), so a consumer can always override your defaults.',
		'Use FOCUS_OUTLINE rather than writing focus styles by hand, so every control matches.',
		'Reach for numberOrUndefinedAttribute when zero and unset are genuinely different.',
	],
	donts: [
		'Don’t concatenate Tailwind classes with template strings; conflicting utilities both survive and the cascade picks the winner.',
		'Don’t pair outline-none with a focus-visible outline — the resting style wins and nothing renders.',
		'Don’t reach for the internal helpers the barrel leaves out; they are how the dialog family talks to itself, not API.',
	],
	a11y: [
		'FOCUS_OUTLINE exists because focus indicators are easy to break silently: everything looks right until you try to tab.',
		'It uses outline rather than ring, which follows the border radius, stays out of layout, and survives overflow: hidden on a parent.',
		'Centralising it means one change updates every control rather than a dozen near-identical strings drifting apart.',
	],
};
