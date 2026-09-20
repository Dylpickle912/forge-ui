import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
	HlmBreadcrumb,
	HlmBreadcrumbItem,
	HlmBreadcrumbLink,
	HlmBreadcrumbList,
	HlmBreadcrumbPage,
	HlmBreadcrumbSeparator,
} from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** The last item is the page you are on, so it is text rather than a link. */
@Component({
	selector: 'app-breadcrumb-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		HlmBreadcrumb,
		HlmBreadcrumbList,
		HlmBreadcrumbItem,
		HlmBreadcrumbLink,
		HlmBreadcrumbPage,
		HlmBreadcrumbSeparator,
		DocsPreview,
	],
	template: `
		<docs-preview>
			<nav hlmBreadcrumb id="bc-basic">
				<ol hlmBreadcrumbList>
					<li hlmBreadcrumbItem>
						<a hlmBreadcrumbLink href="#/overview">Home</a>
						<span hlmBreadcrumbSeparator>/</span>
					</li>
					<li hlmBreadcrumbItem>
						<a hlmBreadcrumbLink href="#/overview">Projects</a>
						<span hlmBreadcrumbSeparator>/</span>
					</li>
					<li hlmBreadcrumbItem>
						<a hlmBreadcrumbLink href="#/overview">Forge UI</a>
						<span hlmBreadcrumbSeparator>/</span>
					</li>
					<li hlmBreadcrumbItem>
						<span hlmBreadcrumbPage id="bc-current">Breadcrumb</span>
					</li>
				</ol>
			</nav>
		</docs-preview>
	`,
})
export class BreadcrumbBasicExample {}
