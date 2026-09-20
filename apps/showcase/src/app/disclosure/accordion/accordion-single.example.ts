import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmAccordion, HlmAccordionContent, HlmAccordionItem, HlmAccordionTrigger } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

const SECTIONS = [
	{ value: 'shipping', title: 'Shipping', body: 'Free over £50. Two to three working days within the UK.' },
	{ value: 'returns', title: 'Returns', body: 'Thirty days, unworn, with a receipt or an order number.' },
	{ value: 'warranty', title: 'Warranty', body: 'Two years against manufacturing defects.' },
];

/** One at a time. Arrow between the headers — scanning them opens nothing. */
@Component({
	selector: 'app-accordion-single-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmAccordion, HlmAccordionItem, HlmAccordionTrigger, HlmAccordionContent, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex w-full max-w-[28rem] flex-col gap-3">
				<div hlmAccordion id="acc-single" [(value)]="open">
					@for (section of sections; track section.value) {
						<div [hlmAccordionItem]="section.value" [id]="'acc-item-' + section.value">
							<h3 class="m-0">
								<button hlmAccordionTrigger [id]="'acc-trigger-' + section.value">
									{{ section.title }}
									<span data-chevron aria-hidden="true">⌄</span>
								</button>
							</h3>
							<div hlmAccordionContent [id]="'acc-content-' + section.value">{{ section.body }}</div>
						</div>
					}
				</div>
				<span class="font-mono text-xs text-pulsar-text-color-subtle">value = {{ open() ?? 'null' }}</span>
			</div>
		</docs-preview>
	`,
})
export class AccordionSingleExample {
	protected readonly sections = SECTIONS;
	protected readonly open = signal<string | null>('shipping');
}
