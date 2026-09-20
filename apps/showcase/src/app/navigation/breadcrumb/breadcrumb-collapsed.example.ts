import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
	HlmBreadcrumb,
	HlmBreadcrumbEllipsis,
	HlmBreadcrumbItem,
	HlmBreadcrumbLink,
	HlmBreadcrumbList,
	HlmBreadcrumbPage,
	HlmBreadcrumbSeparator,
} from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/**
 * A deep trail with its middle collapsed. The ellipsis keeps an accessible name, because
 * "there are more pages between these" is worth knowing rather than silently skipping.
 */
@Component({
	selector: 'app-breadcrumb-collapsed-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		HlmBreadcrumb,
		HlmBreadcrumbList,
		HlmBreadcrumbItem,
		HlmBreadcrumbLink,
		HlmBreadcrumbPage,
		HlmBreadcrumbSeparator,
		HlmBreadcrumbEllipsis,
		DocsPreview,
	],
	template: `
		<docs-preview>
			<nav hlmBreadcrumb id="bc-collapsed" label="Collapsed breadcrumb">
				<ol hlmBreadcrumbList>
					<li hlmBreadcrumbItem>
						<a hlmBreadcrumbLink href="#/overview">Home</a>
						<span hlmBreadcrumbSeparator>›</span>
					</li>
					<li hlmBreadcrumbItem>
						<span hlmBreadcrumbEllipsis id="bc-ellipsis" aria-label="Three more pages">…</span>
						<span hlmBreadcrumbSeparator>›</span>
					</li>
					<li hlmBreadcrumbItem>
						<a hlmBreadcrumbLink href="#/overview">Components</a>
						<span hlmBreadcrumbSeparator>›</span>
					</li>
					<li hlmBreadcrumbItem>
						<span hlmBreadcrumbPage>Breadcrumb</span>
					</li>
				</ol>
			</nav>
		</docs-preview>
	`,
})
export class BreadcrumbCollapsedExample {}
