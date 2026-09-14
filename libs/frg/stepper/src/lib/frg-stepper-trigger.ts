import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCheck } from '@ng-icons/lucide';
import { injectOreStepperStep, OreStepperTrigger } from '@forge-ui/ore/stepper';
import { frg } from '@forge-ui/frg/utils';
import type { ClassValue } from 'clsx';

/** Styled step header: a numbered/checked indicator plus a projected label. */
@Component({
	selector: 'frg-stepper-trigger',
	imports: [OreStepperTrigger, NgIcon],
	providers: [provideIcons({ lucideCheck })],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<button oreStepperTrigger [class]="_computedClass()" data-slot="stepper-trigger">
			<span
				class="forge-stepper-indicator flex size-8 shrink-0 items-center justify-center rounded-full border text-sm font-medium transition-colors group-data-[state=active]/step-trigger:border-primary group-data-[state=active]/step-trigger:bg-primary group-data-[state=active]/step-trigger:text-primary-foreground group-data-[state=completed]/step-trigger:border-primary group-data-[state=completed]/step-trigger:bg-primary group-data-[state=completed]/step-trigger:text-primary-foreground group-data-[state=inactive]/step-trigger:text-muted-foreground"
			>
				@if (_step.completed()) {
					<ng-icon name="lucideCheck" class="text-base" />
				} @else {
					{{ _step.index() + 1 }}
				}
			</span>
			<span class="flex flex-col items-start text-left">
				<ng-content />
			</span>
		</button>
	`,
})
export class FrgStepperTrigger {
	protected readonly _step = injectOreStepperStep();

	public readonly userClass = input<ClassValue>('', { alias: 'class' });

	protected readonly _computedClass = computed(() =>
		frg(
			'forge-stepper-trigger group/step-trigger inline-flex items-center gap-2 rounded-md text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:cursor-not-allowed',
			this.userClass(),
		),
	);
}
