import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmKbd, HlmKbdGroup } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Single keys, a chord, and a glyph chord with the shortcut spelled out for screen readers. */
@Component({
	selector: 'app-kbd-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmKbd, HlmKbdGroup, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex flex-col gap-4 text-sm text-pulsar-text-color-default">
				<div class="flex items-center gap-2">
					Press <kbd hlmKbd id="kbd-esc">Esc</kbd> to close.
				</div>

				<div class="flex items-center gap-2">
					Open the palette with
					<span hlmKbdGroup id="kbd-chord">
						<kbd hlmKbd>Ctrl</kbd>
						<span aria-hidden="true">+</span>
						<kbd hlmKbd>K</kbd>
					</span>
				</div>

				<div class="flex items-center gap-2">
					On a Mac,
					<span hlmKbdGroup id="kbd-mac" aria-label="Command K">
						<kbd hlmKbd aria-hidden="true">⌘</kbd>
						<kbd hlmKbd aria-hidden="true">K</kbd>
					</span>
				</div>

				<div class="flex items-center gap-3">
					<kbd hlmKbd size="sm" id="kbd-sm">sm</kbd>
					<kbd hlmKbd id="kbd-md">default</kbd>
					<kbd hlmKbd size="lg" id="kbd-lg">lg</kbd>
				</div>
			</div>
		</docs-preview>
	`,
})
export class KbdBasicExample {}
