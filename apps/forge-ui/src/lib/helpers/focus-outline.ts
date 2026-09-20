/**
 * The library's focus indicator, as Tailwind classes.
 *
 * Every interactive element uses `outline`, never `ring`: an outline follows the element's
 * border radius, does not participate in layout, and survives `overflow: hidden` on a parent.
 *
 * `outline-solid` is spelled out because a control that also sets `outline-hidden` or
 * `outline-none` for its resting state would otherwise leave `outline-style: none` in place
 * and render no focus indicator at all, however wide the outline is.
 */
export const FOCUS_OUTLINE =
	'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-pulsar-primary';

/** Same indicator, tinted for a control that is in an error state. */
export const FOCUS_OUTLINE_ERROR =
	'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-pulsar-error';
