import { type ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { provideFrgConfirmation } from '@forge-ui/frg/confirmation';
import { provideForgeThemes } from '@forge-ui/ore/theme';
import { appRoutes } from './app.routes';
import { showcaseThemes } from './themes';

export const appConfig: ApplicationConfig = {
	providers: [
		provideZoneChangeDetection({ eventCoalescing: true }),
		provideRouter(appRoutes, withInMemoryScrolling({ scrollPositionRestoration: 'top' })),
		provideForgeThemes({ themes: showcaseThemes, activeTheme: 'default' }),
		provideFrgConfirmation(),
	],
};
