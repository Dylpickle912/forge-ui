import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
	selector: 'app-root',
	imports: [RouterOutlet],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<div class="flex min-h-screen">
			<aside class="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r bg-sidebar text-sidebar-foreground md:flex">
				<div class="flex h-14 items-center gap-2 border-b px-5 font-semibold">
					<span class="inline-block size-5 rounded bg-primary"></span>
					Forge UI
				</div>
				<nav>Nav</nav>
			</aside>

			<div class="flex min-w-0 flex-1 flex-col">
				<header class="sticky top-0 z-10 flex h-14 items-center justify-end gap-3 border-b bg-background/80 px-6 backdrop-blur">
					Header
				</header>

				<main class="flex-1">
					<router-outlet />
				</main>
			</div>
		</div>
	`,
})
export class App {
}
