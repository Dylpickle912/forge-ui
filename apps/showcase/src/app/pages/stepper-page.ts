import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FrgButton } from '@forge-ui/frg/button';
import { FrgStepperImports } from '@forge-ui/frg/stepper';
import { type ApiRow, DOCS_IMPORTS } from '../shared/docs';

@Component({
	selector: 'app-stepper-page',
	imports: [DOCS_IMPORTS, FrgStepperImports, FrgButton],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<docs-page title="Stepper" lead="Track multi-step flows. Linear mode gates forward jumps to next().">
			<docs-section heading="Example">
				<docs-example caption="Click a completed step to go back; Next advances">
					<div class="w-full">
						<frg-stepper [(activeStep)]="step" [linear]="true">
							<frg-stepper-step>
								<frg-stepper-trigger>Account</frg-stepper-trigger>
								<frg-stepper-separator />
							</frg-stepper-step>
							<frg-stepper-step>
								<frg-stepper-trigger>Profile</frg-stepper-trigger>
								<frg-stepper-separator />
							</frg-stepper-step>
							<frg-stepper-step>
								<frg-stepper-trigger>Review</frg-stepper-trigger>
							</frg-stepper-step>
						</frg-stepper>

						<div frgStepperContent [step]="0" class="text-sm text-muted-foreground">Set up your account.</div>
						<div frgStepperContent [step]="1" class="text-sm text-muted-foreground">Fill in your profile.</div>
						<div frgStepperContent [step]="2" class="text-sm text-muted-foreground">Review and submit.</div>

						<div class="mt-2 flex gap-2">
							<button frgBtn variant="outline" (click)="step.set(step() - 1)" [disabled]="step() === 0">Back</button>
							<button frgBtn (click)="step.set(step() + 1)" [disabled]="step() === 2">Next</button>
						</div>
					</div>
				</docs-example>
			</docs-section>

			<docs-section heading="API">
				<docs-api-table [rows]="api" />
			</docs-section>
		</docs-page>
	`,
})
export class StepperPage {
	protected readonly step = signal(0);

	protected readonly api: ApiRow[] = [
		{ name: 'activeStep', type: 'model<number>', default: '0', description: 'The active step index.' },
		{ name: 'orientation', type: `'horizontal' | 'vertical'`, default: `'horizontal'`, description: 'Layout direction.' },
		{ name: 'linear', type: 'boolean', default: 'false', description: 'Gate forward jumps to next().' },
		{ name: 'next() / previous() / goTo(i)', type: 'method', description: 'Navigation on the oreStepper instance.' },
	];
}
