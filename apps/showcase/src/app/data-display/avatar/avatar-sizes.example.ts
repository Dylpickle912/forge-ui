import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmAvatar, HlmAvatarFallback } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** The four sizes, and a stacked group of the kind used to show who is on a thing. */
@Component({
	selector: 'app-avatar-sizes-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmAvatar, HlmAvatarFallback, DocsPreview],
	template: `
		<docs-preview layout="start">
			<span hlmAvatar id="av-sm" size="sm" role="img" aria-label="Small"><span hlmAvatarFallback>SM</span></span>
			<span hlmAvatar id="av-md" role="img" aria-label="Default"><span hlmAvatarFallback>MD</span></span>
			<span hlmAvatar id="av-lg" size="lg" role="img" aria-label="Large"><span hlmAvatarFallback>LG</span></span>
			<span hlmAvatar id="av-xl" size="xl" role="img" aria-label="Extra large"><span hlmAvatarFallback>XL</span></span>

			<span class="h-8 w-px bg-pulsar-border-color-subtle"></span>

			<div class="flex -space-x-2" role="group" aria-label="Three collaborators">
				<span hlmAvatar size="sm" class="outline outline-2 outline-pulsar-background-color-default" role="img" aria-label="Ada">
					<span hlmAvatarFallback>A</span>
				</span>
				<span hlmAvatar size="sm" class="outline outline-2 outline-pulsar-background-color-default" role="img" aria-label="Grace">
					<span hlmAvatarFallback>G</span>
				</span>
				<span hlmAvatar size="sm" class="outline outline-2 outline-pulsar-background-color-default" role="img" aria-label="Katherine">
					<span hlmAvatarFallback>K</span>
				</span>
			</div>
		</docs-preview>
	`,
})
export class AvatarSizesExample {}
