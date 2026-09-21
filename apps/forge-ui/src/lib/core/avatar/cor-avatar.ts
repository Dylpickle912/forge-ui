import { computed, Directive, effect, inject, input, signal } from '@angular/core';

/** Where the image has got to. The fallback shows for every state except `loaded`. */
export type CorAvatarImageState = 'idle' | 'loading' | 'loaded' | 'error';

/**
 * Headless avatar: coordinates an image with the fallback that stands in for it.
 *
 * The fallback is shown until the image has actually loaded, and again if it fails. Rendering
 * both and hiding one with CSS would flash the initials under a slow image and leave a broken
 * icon behind a failed one, so the state is tracked explicitly and only one is ever in the DOM.
 */
@Directive({
	selector: '[corAvatar]',
	exportAs: 'corAvatar',
})
export class CorAvatar {
	private readonly _imageState = signal<CorAvatarImageState>('idle');

	public readonly imageState = this._imageState.asReadonly();
	public readonly showFallback = computed(() => this._imageState() !== 'loaded');

	public setImageState(state: CorAvatarImageState): void {
		this._imageState.set(state);
	}
}

/**
 * The image. Report its own load and error events up to the avatar.
 *
 * A `src` that is empty or missing counts as an error rather than a load, so a record with no
 * picture shows its initials instead of an empty box.
 */
@Directive({
	selector: 'img[corAvatarImage]',
	exportAs: 'corAvatarImage',
	host: {
		// Declaring src as an input takes the binding off the element, so the attribute has to
		// be written back — without this the img never gets a src at all, no load or error ever
		// fires, and every avatar sits on its fallback forever.
		'[attr.src]': 'src() || null',
		'[attr.data-state]': 'avatar.imageState()',
		'[hidden]': 'avatar.showFallback()',
		'(load)': 'avatar.setImageState("loaded")',
		'(error)': 'avatar.setImageState("error")',
	},
})
export class CorAvatarImage {
	protected readonly avatar = inject(CorAvatar);

	public readonly src = input<string | null | undefined>(undefined);

	constructor() {
		// An absent src never fires load or error, so it is judged here instead. This also
		// resets the state when the src changes, so swapping to a new image shows the fallback
		// again rather than leaving the previous person's picture in place while it loads.
		effect(() => {
			this.avatar.setImageState(this.src() ? 'loading' : 'error');
		});
	}
}

/** The stand-in, shown until the image loads and again if it fails. */
@Directive({
	selector: '[corAvatarFallback]',
	exportAs: 'corAvatarFallback',
	host: {
		'[hidden]': '!avatar.showFallback()',
	},
})
export class CorAvatarFallback {
	protected readonly avatar = inject(CorAvatar);
}
