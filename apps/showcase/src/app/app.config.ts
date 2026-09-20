import { type ApplicationConfig, inject, provideAppInitializer, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { appRoutes } from './app.routes';
import { ForgeThemeService, IconRegistryService } from '@forge-ui';

export const appConfig: ApplicationConfig = {
	providers: [
		provideZonelessChangeDetection(),
		provideRouter(appRoutes, withInMemoryScrolling({ scrollPositionRestoration: 'top' })),
		provideAppInitializer(() => {
			inject(ForgeThemeService);

			const iconRegistryService = inject(IconRegistryService);
			iconRegistryService.registerIconSet('lucide', {
				type: 'Font',
				className: 'lucide-outlined',
			});
			iconRegistryService.registerIconSet('phosphor', {
				type: 'Font',
				className: 'phosphor-outlined',
			});

			iconRegistryService.setDefaultIconSet('lucide');
		}),
	],
};
