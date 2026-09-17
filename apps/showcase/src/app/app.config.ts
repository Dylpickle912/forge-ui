import { type ApplicationConfig, inject, provideAppInitializer, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { appRoutes } from './app.routes';
import { ForgeThemeService } from '@forge-ui';

export const appConfig: ApplicationConfig = {
	providers: [
		provideZonelessChangeDetection(),
		provideRouter(appRoutes, withInMemoryScrolling({ scrollPositionRestoration: 'top' })),
		provideAppInitializer(() => {
			inject(ForgeThemeService);
		})
	],
};
