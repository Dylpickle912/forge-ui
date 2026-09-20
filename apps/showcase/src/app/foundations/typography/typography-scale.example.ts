import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
	HlmBlockquote,
	HlmCode,
	HlmH1,
	HlmH2,
	HlmH3,
	HlmH4,
	HlmLarge,
	HlmLead,
	HlmMuted,
	HlmP,
	HlmSmall,
	HlmUl,
} from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** The whole scale in a run of prose, which is the only way to judge a type scale. */
@Component({
	selector: 'app-typography-scale-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		HlmH1,
		HlmH2,
		HlmH3,
		HlmH4,
		HlmP,
		HlmLead,
		HlmLarge,
		HlmSmall,
		HlmMuted,
		HlmBlockquote,
		HlmCode,
		HlmUl,
		DocsPreview,
	],
	template: `
		<docs-preview>
			<article class="w-full max-w-[42rem]">
				<h1 hlmH1 id="ty-h1">Forge UI</h1>
				<p hlmLead id="ty-lead">An Angular component library in two layers, built on the Pulsar tokens.</p>

				<h2 hlmH2 id="ty-h2">Installing</h2>
				<p hlmP>
					Add the package, then import <code hlmCode id="ty-code">styles.css</code> once at the root of
					your application.
				</p>

				<h3 hlmH3 id="ty-h3">The two layers</h3>
				<ul hlmUl id="ty-ul">
					<li>Headless behaviour primitives, with no visual opinion.</li>
					<li>Tailwind-styled shells built on top of them.</li>
				</ul>

				<h4 hlmH4 id="ty-h4">A note on levels</h4>
				<p hlmP>
					<span hlmLarge>The element is yours to choose.</span>
					A heading level belongs to the document outline, not to how large the text should look.
				</p>

				<blockquote hlmBlockquote id="ty-quote">
					Bring your own design system — the engine layer has no opinion about how anything looks.
				</blockquote>

				<p hlmMuted id="ty-muted">Secondary text, for the things that matter less.</p>
				<p hlmSmall id="ty-small">Fine print, for the things that matter least.</p>
			</article>
		</docs-preview>
	`,
})
export class TypographyScaleExample {}
