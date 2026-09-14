import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NAV } from '../app.routes';

@Component({
	selector: 'app-home-page',
	imports: [RouterLink],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<div class="mx-auto max-w-3xl px-6 py-10">
			<h1 class="text-3xl font-bold tracking-tight">Forge UI</h1>
			<p class="mt-2 text-lg text-muted-foreground">
				Headless (<code class="font-mono text-sm">ore</code>) + styled
				(<code class="font-mono text-sm">frg</code>) Angular components. This showcase documents the newly added
				pieces: a re-taxonomized button, a searchable select, a full-HSV color picker, a stepper, a confirmation
				service, and a token-based theming system.
			</p>

			<div class="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
				@for (item of cards; track item.path) {
					<a
						[routerLink]="['/', item.path]"
						class="rounded-lg border p-4 transition-colors hover:border-primary hover:bg-accent/40"
					>
						<div class="font-medium">{{ item.title }}</div>
					</a>
				}
			</div>
		</div>
	`,
})
export class HomePage {
	protected readonly cards = NAV.filter((n) => n.path !== '');
}
