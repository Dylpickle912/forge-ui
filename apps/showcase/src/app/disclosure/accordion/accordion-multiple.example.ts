import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmAccordion, HlmAccordionContent, HlmAccordionItem, HlmAccordionTrigger } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/**
 * Many open at once on the left; on the right, single with `collapsible="false"`, so clicking
 * the open section does not close it and one panel is always showing.
 */
@Component({
	selector: 'app-accordion-multiple-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmAccordion, HlmAccordionItem, HlmAccordionTrigger, HlmAccordionContent, DocsPreview],
	template: `
		<docs-preview layout="grid">
			<div class="flex flex-col gap-2">
				<span class="text-xs tracking-[0.08em] uppercase text-pulsar-text-color-subtle">multiple</span>
				<div hlmAccordion id="acc-multi" type="multiple" [(value)]="openMany">
					<div hlmAccordionItem="build" id="acc-build">
						<h3 class="m-0">
							<button hlmAccordionTrigger id="acc-t-build">
								Build <span data-chevron aria-hidden="true">⌄</span>
							</button>
						</h3>
						<div hlmAccordionContent>Runs on every push to a tracked branch.</div>
					</div>
					<div hlmAccordionItem="test" id="acc-test">
						<h3 class="m-0">
							<button hlmAccordionTrigger id="acc-t-test">
								Test <span data-chevron aria-hidden="true">⌄</span>
							</button>
						</h3>
						<div hlmAccordionContent>Unit and integration, in parallel.</div>
					</div>
					<div hlmAccordionItem="deploy" id="acc-deploy" disabled>
						<h3 class="m-0">
							<button hlmAccordionTrigger id="acc-t-deploy">
								Deploy (disabled) <span data-chevron aria-hidden="true">⌄</span>
							</button>
						</h3>
						<div hlmAccordionContent>Requires an approval.</div>
					</div>
				</div>
				<span class="font-mono text-xs text-pulsar-text-color-subtle">[{{ openMany().join(', ') }}]</span>
			</div>

			<div class="flex flex-col gap-2">
				<span class="text-xs tracking-[0.08em] uppercase text-pulsar-text-color-subtle">
					single, not collapsible
				</span>
				<div hlmAccordion id="acc-sticky" [collapsible]="false" [(value)]="sticky">
					<div hlmAccordionItem="one" id="acc-one">
						<h3 class="m-0">
							<button hlmAccordionTrigger id="acc-t-one">
								Always one open <span data-chevron aria-hidden="true">⌄</span>
							</button>
						</h3>
						<div hlmAccordionContent>Clicking this header again leaves it open.</div>
					</div>
					<div hlmAccordionItem="two" id="acc-two">
						<h3 class="m-0">
							<button hlmAccordionTrigger id="acc-t-two">
								The other one <span data-chevron aria-hidden="true">⌄</span>
							</button>
						</h3>
						<div hlmAccordionContent>Opening this closes the first.</div>
					</div>
				</div>
			</div>
		</docs-preview>
	`,
})
export class AccordionMultipleExample {
	protected readonly openMany = signal<string[]>(['build']);
	protected readonly sticky = signal<string | null>('one');
}
